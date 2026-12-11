-- klantzin_01_bewerkingen.sql — 11-12-2026 — hoort bij index.html v4.134.0
-- Werkzaamheden in de offerte uit de calculatie: een klantzin per bewerking.
-- Ontwerp: claude/Ontwerp_Klanttekst_bewerkingen.md (9-12-2026).
--
-- Wat dit bestand doet
--   1. Drie kolommen op public.bewerkingen (alle drie leeg toegestaan):
--        klantzin             de zin voor de klant als de bewerking op 100% of meer staat.
--                             Een hele zin die met "Wij" begint.
--        klantzin_waar_nodig  de vorm voor een bewerking tussen 0 en 100%: een zinsdeel
--                             zonder begin, met het werkwoord voorop ("plamuren wij
--                             beschadigingen"). De app zet er "Waar nodig" voor.
--        klantzin_dekt        de bewerking waarvan deze zin het werk ook noemt (een
--                             hulpbewerking, zoals Schuren plamuur bij Plaatselijk plamuren).
--                             Die hulpbewerking heeft zelf bewust geen klantzin.
--      Zijn beide zinnen leeg en dekt geen andere zin de bewerking, dan noemt de offerte
--      de bewerking nooit en meldt de knop Controleer dat de klantzin ontbreekt.
--   2. De startvulling: de 85 zinnen uit de lijst die Gian op 11-12-2026 heeft nagelopen
--      (88 bewerkingen in een verfsysteem, waarvan 5 hulpbewerkingen zonder eigen zin, plus
--      2 bewerkingen die niet in een verfsysteem zitten maar wel in recente calculaties).
--      De startvulling draait alleen de eerste keer: heeft al een bewerking een klantzin,
--      dan slaat het bestand haar helemaal over. Wat Gian daarna in de app aanpast of
--      leegmaakt, blijft dus staan als dit bestand opnieuw gedraaid wordt.
--
-- De sleutel in de lijst is het begin (8 tekens) van het id van de bewerking. Dat begin is
-- op 11-12-2026 voor alle 556 bewerkingen uniek (GEMETEN). Past een sleutel op meer dan
-- één bewerking, dan stopt het bestand zonder iets te vullen. Past hij op geen enkele
-- (de bewerking is later verwijderd), dan slaat het bestand die regel over en meldt het
-- het aantal.
--
-- Rechten: de kolommen vallen onder de bestaande rijbeveiliging van bewerkingen
-- (policy "ingelogd alles bewerkingen"). Er komt geen tabel bij.
-- De app v4.133.0 en ouder leest de kolommen niet en schrijft ze niet: een oude versie
-- die nog open staat verandert er niets aan.
--
-- Idempotent: opnieuw draaien kan zonder risico.
--
-- Live gezet op 11-12-2026 via de Supabase-koppeling als migratie klantzin_01_bewerkingen
-- (versie 20261211175807): dezelfde opdrachten als hieronder, met een kortere kop.
-- GEMETEN na het draaien: 85 bewerkingen gevuld, 9 verwijzingen; de md5 van alle zinnen in
-- de database is f1fabad43a72e2c50c766df9eeb9584b, gelijk aan de lijst in dit bestand.
--
-- Terugdraaien (de zinnen zijn dan weg):
--   alter table public.bewerkingen drop column if exists klantzin_dekt;
--   alter table public.bewerkingen drop column if exists klantzin_waar_nodig;
--   alter table public.bewerkingen drop column if exists klantzin;
--   -- index.html v4.134.0 blijft dan werken; het blok "Uit de calculatie" levert geen tekst.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'bewerkingen') then
    raise exception 'Tabel bewerkingen ontbreekt';
  end if;
end $$;

alter table public.bewerkingen add column if not exists klantzin text;
alter table public.bewerkingen add column if not exists klantzin_waar_nodig text;
alter table public.bewerkingen add column if not exists klantzin_dekt uuid;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'bewerkingen_klantzin_dekt_fkey' and conrelid = 'public.bewerkingen'::regclass) then
    alter table public.bewerkingen
      add constraint bewerkingen_klantzin_dekt_fkey
      foreign key (klantzin_dekt) references public.bewerkingen(id) on delete set null;
  end if;
end $$;

comment on column public.bewerkingen.klantzin is
  'v4.134.0 — zin voor de klant bij 100% of meer, begint met "Wij". Leeg = de offerte noemt de bewerking niet.';
comment on column public.bewerkingen.klantzin_waar_nodig is
  'v4.134.0 — zinsdeel voor de klant bij een percentage tussen 0 en 100, werkwoord voorop; de app zet er "Waar nodig" voor.';
comment on column public.bewerkingen.klantzin_dekt is
  'v4.134.0 — id van de hulpbewerking waarvan deze klantzin het werk ook noemt. Leeg = geen.';

-- Startvulling
do $$
declare
  n_dubbel int; n_weg int; n_dekt_weg int; n_gevuld int; n_al int;
begin
  -- Eerste-keer-slot: heeft al een bewerking een klantzin of een verwijzing, dan is de
  -- startvulling eerder gedraaid en blijft alles zoals het nu is. Zo komt een zin die Gian
  -- later bewust heeft leeggemaakt niet terug.
  select count(*) into n_al from public.bewerkingen
   where klantzin is not null or klantzin_waar_nodig is not null or klantzin_dekt is not null;
  if n_al > 0 then
    raise notice 'Klantzinnen: startvulling overgeslagen, % bewerking(en) hebben al een klantzin', n_al;
    return;
  end if;
  drop table if exists pg_temp._klantzin_start;
  create temp table _klantzin_start (k text primary key, vol text, wn text, dekt text);
  insert into _klantzin_start (k, vol, wn, dekt) values
    ('8210666d', 'Wij dekken af en plakken af wat niet geschilderd wordt.', 'dekken wij af en plakken wij af wat niet geschilderd wordt', null),
    ('b2996064', 'Wij plaatsen hoekprofielen.', 'plaatsen wij hoekprofielen', null),
    ('11095523', 'Wij reinigen de ondergrond.', 'reinigen wij de ondergrond', null),
    ('f5ffb337', 'Wij reinigen de ondergrond.', 'reinigen wij de ondergrond', null),
    ('82fb7bf0', 'Wij reinigen de roeden.', 'reinigen wij de roeden', null),
    ('d8195195', 'Wij brengen een voorstrijkmiddel aan.', 'brengen wij een voorstrijkmiddel aan', null),
    ('82482c9d', 'Wij brengen een laag coating aan.', 'brengen wij een laag coating aan', null),
    ('3c9714a5', 'Wij leggen een wapeningsvlies in de coating.', 'leggen wij een wapeningsvlies in de coating', null),
    ('d8dffaf3', 'Wij reinigen de ondergrond met de hogedrukreiniger.', 'reinigen wij de ondergrond met de hogedrukreiniger', null),
    ('35675e5b', 'Wij herstellen beschadigingen in het beton.', 'herstellen wij beschadigingen in het beton', null),
    ('ebd255ea', 'Wij brengen glasweefselbehang aan.', 'brengen wij glasweefselbehang aan', 'e550935d'),
    ('3d551e6f', 'Wij brengen rauhfaserbehang aan.', 'brengen wij rauhfaserbehang aan', 'e550935d'),
    ('b196d2a5', 'Wij brengen een laag muurverf aan.', 'brengen wij een laag muurverf aan', null),
    ('5553cbc9', 'Wij lakken het metaal af.', 'lakken wij het metaal af', null),
    ('a4bb296f', 'Wij ontroesten het metaal en brengen roestwerende grondverf aan.', 'ontroesten wij het metaal en brengen wij roestwerende grondverf aan', null),
    ('955a78c6', 'Wij brengen een voorlaklaag aan.', 'brengen wij een voorlaklaag aan', null),
    ('0ffa0d03', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af', null),
    ('fd6eba72', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af', null),
    ('189e2c96', 'Wij brengen een grondlaag aan.', 'brengen wij een grondlaag aan', null),
    ('180ba7e0', 'Wij brengen een grondlaag aan.', 'brengen wij een grondlaag aan', null),
    ('1b224c97', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal', null),
    ('534bd6ce', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal', null),
    ('fed26ef1', 'Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad', '1fd78c1a'),
    ('b8f807ba', 'Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad', '72fabe57'),
    ('37cb7039', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk', null),
    ('df1da2ed', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk', null),
    ('914e0538', 'Wij verwijderen de oude verflagen.', 'verwijderen wij de oude verflagen', null),
    ('c8cd2a93', 'Wij verwijderen de oude verflagen.', 'verwijderen wij de oude verflagen', null),
    ('5fcdb624', 'Wij zetten het houtwerk dun in de plamuur.', 'zetten wij het houtwerk dun in de plamuur', null),
    ('1a068c91', 'Wij zetten het houtwerk dun in de plamuur.', 'zetten wij het houtwerk dun in de plamuur', null),
    ('67a63822', 'Wij verwijderen de oude verflagen.', 'verwijderen wij de oude verflagen', null),
    ('a2603408', 'Wij verwijderen de oude verflagen.', 'verwijderen wij de oude verflagen', null),
    ('f2860f76', 'Wij verwijderen de oude verflagen van de roeden.', 'verwijderen wij de oude verflagen van de roeden', null),
    ('0c42c895', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af', null),
    ('e8b613d5', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af', null),
    ('56245985', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af', null),
    ('ae42b3a7', 'Wij lakken de roeden af.', 'lakken wij de roeden af', null),
    ('65862816', 'Wij brengen een grondlaag aan.', 'brengen wij een grondlaag aan', null),
    ('3eae462e', 'Wij brengen een grondlaag aan.', 'brengen wij een grondlaag aan', null),
    ('cdc08f03', 'Wij brengen een grondlaag aan op de roeden.', 'brengen wij een grondlaag aan op de roeden', null),
    ('86134452', 'Wij vernieuwen de kitvoegen.', 'vernieuwen wij de kitvoegen', null),
    ('7aff04cf', 'Wij herstellen beschadigingen met tweecomponentenplamuur en schuren deze glad.', 'herstellen wij beschadigingen met tweecomponentenplamuur en schuren wij deze glad', '58089c86'),
    ('ad1112f5', 'Wij herstellen beschadigingen met tweecomponentenplamuur en schuren deze glad.', 'herstellen wij beschadigingen met tweecomponentenplamuur en schuren wij deze glad', '7d7ac77d'),
    ('e35ecf69', 'Wij herstellen beschadigingen aan de roeden met tweecomponentenplamuur en schuren deze glad.', 'herstellen wij beschadigingen aan de roeden met tweecomponentenplamuur en schuren wij deze glad', '58089c86'),
    ('d6f9831b', 'Wij verwijderen loszittende verf.', 'verwijderen wij loszittende verf', null),
    ('a85f48a0', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk', null),
    ('236fbeae', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk', null),
    ('e6fcc342', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal', null),
    ('699a2176', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal', null),
    ('d59567e5', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal', null),
    ('1bb5188d', 'Wij schuren de roeden.', 'schuren wij de roeden', null),
    ('1fb8021d', 'Wij matteren het oppervlak en brengen een hechtprimer aan.', 'matteren wij het oppervlak en brengen wij een hechtprimer aan', null),
    ('0345e161', 'Wij lakken het oppervlak af.', 'lakken wij het oppervlak af', null),
    ('55da9e7c', 'Wij brengen een laag gevelverf aan.', 'brengen wij een laag gevelverf aan', null),
    ('4e6a376e', 'Wij brengen een impregneerlaag aan.', 'brengen wij een impregneerlaag aan', null),
    ('d6b0fd13', 'Wij borstelen loszittende delen van de oude laag weg.', 'borstelen wij loszittende delen van de oude laag weg', null),
    ('32c3743e', 'Wij brengen een laag roestwerende grondverf aan.', 'brengen wij een laag roestwerende grondverf aan', null),
    ('03c8a87a', 'Wij brengen een laag roestwerende grondverf aan.', 'brengen wij een laag roestwerende grondverf aan', null),
    ('135231ee', 'Wij lakken het metaal af.', 'lakken wij het metaal af', null),
    ('02e11c5f', 'Wij lakken het metaal af.', 'lakken wij het metaal af', null),
    ('0e554532', 'Wij verwijderen loszittende verf en roest.', 'verwijderen wij loszittende verf en roest', null),
    ('a1fbddb9', 'Wij schuren het metaal.', 'schuren wij het metaal', null),
    ('3ae2f03f', 'Wij schuren het metaal.', 'schuren wij het metaal', null),
    ('e00cbf8c', 'Wij brengen een laag roestwerende grondverf aan.', 'brengen wij een laag roestwerende grondverf aan', null),
    ('5e4f3fd6', 'Wij brengen een laag roestwerende grondverf aan.', 'brengen wij een laag roestwerende grondverf aan', null),
    ('a6e0e232', 'Wij lakken het metaal af.', 'lakken wij het metaal af', null),
    ('dc76f019', 'Wij lakken het metaal af.', 'lakken wij het metaal af', null),
    ('16d78830', 'Wij verwijderen loszittende verf en roest.', 'verwijderen wij loszittende verf en roest', null),
    ('0d95fc1d', 'Wij verwijderen loszittende verf en roest.', 'verwijderen wij loszittende verf en roest', null),
    ('2638c932', 'Wij schuren het metaal.', 'schuren wij het metaal', null),
    ('af0239e4', 'Wij schuren het metaal.', 'schuren wij het metaal', null),
    ('cf5a0d75', 'Wij verwijderen het oude behang (stelpost).', 'verwijderen wij het oude behang (stelpost)', null),
    ('a48318a0', 'Wij schuren het stucwerk glad.', 'schuren wij het stucwerk glad', null),
    ('5b4f60a5', 'Wij brengen een laag muurverf aan.', 'brengen wij een laag muurverf aan', null),
    ('7b1af1ba', 'Wij brengen een laag muurverf aan.', 'brengen wij een laag muurverf aan', null),
    ('394a2a2d', 'Wij brengen renovlies aan.', 'brengen wij renovlies aan', 'e550935d'),
    ('112cae3b', 'Wij herstellen beschadigingen in het stucwerk.', 'herstellen wij beschadigingen in het stucwerk', null),
    ('68750589', 'Wij strijken de ondergrond voor.', 'strijken wij de ondergrond voor', null),
    ('88017f71', 'Wij brengen een laag gevelverf aan.', 'brengen wij een laag gevelverf aan', null),
    ('c01f77d9', 'Wij brengen een laag gevelverf aan.', 'brengen wij een laag gevelverf aan', null),
    ('99bbd65b', 'Wij reinigen de ondergrond met de hogedrukreiniger.', 'reinigen wij de ondergrond met de hogedrukreiniger', null),
    ('3bc38c15', 'Wij herstellen beschadigingen in de ondergrond.', 'herstellen wij beschadigingen in de ondergrond', null),
    ('820bbf01', 'Wij strijken de ondergrond voor.', 'strijken wij de ondergrond voor', null),
    ('ff5cf901', 'Wij verwijderen loszittende verf.', 'verwijderen wij loszittende verf', null),
    ('b66c5fbc', 'Wij brengen duplexbehang aan.', 'brengen wij duplexbehang aan', 'e550935d');

  select count(*) into n_dubbel from _klantzin_start z
   where (select count(*) from public.bewerkingen b where left(b.id::text, 8) = z.k) > 1;
  if n_dubbel > 0 then
    raise exception 'Startvulling gestopt: % sleutel(s) passen op meer dan één bewerking', n_dubbel;
  end if;
  select count(*) into n_dubbel from (select distinct dekt from _klantzin_start where dekt is not null) d
   where (select count(*) from public.bewerkingen b where left(b.id::text, 8) = d.dekt) > 1;
  if n_dubbel > 0 then
    raise exception 'Startvulling gestopt: % hulpbewerking-sleutel(s) passen op meer dan één bewerking', n_dubbel;
  end if;

  select count(*) into n_weg from _klantzin_start z
   where not exists (select 1 from public.bewerkingen b where left(b.id::text, 8) = z.k);
  select count(*) into n_dekt_weg from _klantzin_start z
   where z.dekt is not null and not exists (select 1 from public.bewerkingen b where left(b.id::text, 8) = z.dekt);

  update public.bewerkingen b
     set klantzin = z.vol,
         klantzin_waar_nodig = z.wn,
         klantzin_dekt = (select d.id from public.bewerkingen d where left(d.id::text, 8) = z.dekt)
    from _klantzin_start z
   where left(b.id::text, 8) = z.k
     and b.klantzin is null and b.klantzin_waar_nodig is null and b.klantzin_dekt is null;
  get diagnostics n_gevuld = row_count;

  raise notice 'Klantzinnen: % bewerking(en) gevuld, % sleutel(s) zonder bewerking overgeslagen, % verwijzing(en) naar een verdwenen hulpbewerking leeg gelaten', n_gevuld, n_weg, n_dekt_weg;
  drop table _klantzin_start;
end $$;

-- Controle
do $$
declare n int;
begin
  select count(*) into n from information_schema.columns
   where table_schema = 'public' and table_name = 'bewerkingen'
     and ((column_name in ('klantzin', 'klantzin_waar_nodig') and data_type = 'text')
       or (column_name = 'klantzin_dekt' and data_type = 'uuid'));
  if n <> 3 then
    raise exception 'Controle mislukt: de drie klantzin-kolommen op bewerkingen zijn niet compleet (% gevonden)', n;
  end if;
end $$;
