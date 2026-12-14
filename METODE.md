# Forskningsgrunnlag og metodeplan – 13. desember 2026

Modell v1 for forskningsdata er et separat, foreløpig registreringslag. Ingen av forskningsresultatene endrer aktive faktorer eller delsum. Kilderegisteret i research-model.js bygger på tidligere overvåkingsnotater; lenker, datoer, originaldata og lisens må kontrolleres før faglig godkjenning. Fiskeslam og arealbruk har foreløpig kun institusjonslenke.

| Tema | Grunnlag | Implementering / videre arbeid |
|---|---|---|
| Gjødsel | NIBIO fiskeslam | Total og tilgjengelig N/P, produktidentitet; aldri likestill total-N med mineral-N |
| N-balanse | IMPRESS, NMBU 336171 | Avlings-N, kløver, engalder, tilført N, satellitt og validering; overskudd er ikke utslipp |
| Belgvekster | FABa LAB 336264 | Fiksering, drensvann, jord og vær; N2O må måles/valideres |
| Karbon | CAPTURE og naturregnskap | Separate lager og lagerendringer, netto CO2-opptak, økosystemtype og LULUCF; ingen automatisk motregning av skog |
| Fangvekster | CAPTURE | 27 ± 12 kg C/daa/år omtalt i overvåkingen; scenario alene, verifiser original og betydning av ± før bruk; N2O separat |
| Biokull | Klimaavtalens rapportering | Registrer mengde, karboninnhold, råvare og pyrolyse; ingen automatisk kreditt |
| Husdyr | Soil2Milk og 336253 | Metan, absolutt utslipp og intensitet per kg produkt; avl må ikke dobbelttelles |
| Lystgass | NOX2N | Direkte og indirekte N2O separat, NH3-N og avrenning som egne størrelser; ingen ny faktor |
| Referanse | SSB 2025 publisert 4. desember | 4,4 Mt CO2e avrundet fra overvåkingen; separat nasjonal referanse, ikke gårdsfaktor |
| Energi | Eksisterende veileder | Behold faktorversjon; fremtidig energimiks, drivstofftype og livsløpsgrense må dokumenteres |

## Dataformat
Forskningsdata lagres i input.research: {version:1,records:[]}. Hver post har id, kind, year, scope (field/farm/national), fieldId ved skifte, source, methodVersion, evidence (measured/user_reported/estimated/scenario), values med enheter fra OFAResearch.units. Valgfri uncertainty er numerisk og må tolkes sammen med dokumentert uncertaintyUnit og uncertaintyMethod. Tilleggsmetadata kan inkludere cropId, season, geometryRef, observationDate, datasetVersion, license, productId, ecosystemType, landUseCategory, treatmentId, baselineId, rawMaterial, pyrolysisMethod, drainageClass, satelliteProduct, validationRef. Disse metadata er foreløpig ikke semantisk validert. Null betyr ukjent; null og 0 er ulike. ID må være unik innen datasettet, ikke garanti mot semantiske duplikater.

Fremtidige faktorer må ha stabil ID, verdi, enhet, gass, systemgrense, kilde, lisens, metodeversjon, gyldighetsperiode, geografisk/produksjonsmessig gyldighet, usikkerhet og eksplisitt faglig godkjenning. Ingen automatisk aktivering fra forskningsregister. Nasjonale referanser og skifter må aldri summeres sammen. Karbonlager er ikke årlig opptak. N2O og N2O-N krever eksplisitt enhetskonvertering. Tiltak må ha referansescenario og kontroll for overlapp.

## Bruk
Forskningsfeltet i nettsiden tar JSON; vis enhetsregister og kilder i informasjonspanelet. Eksport/import og lokal lagring beholder forskningsdata. Eldre 0.01-filer uten research leses med tomt forskningslag. OFA/AgShare-integrasjon, kart, automatisk satellittimport, beregning av N-balanse og forskningsbaserte utslipp, formbasert redigering og faglig validering gjenstår. Ingen ekstern database endres.

## Mathvete: kildekontroll 14. desember 2026
Henriksen, T., Seehusen, T., Byers, E. & Borg, P. (2026), Evaluering av noen praktiske tiltak for å redusere miljø- og klimaavtrykk ved produksjon av mathvete. https://doi.org/10.21350/g3jw-8d37. Publikasjonsoversikt: https://www.nibio.no/publikasjoner/nibio-rapport?department%5B%5D=5c066e4d-ca1d-40cf-be83-e67fd16f2a18&division%5B%5D=a19fbb50-0c49-4057-8c1a-66b1087a02e6 . Nyhetsoversikt https://nibio.no/nyheter bekrefter omtale 14.12.2026. Rapporten bygger på litteratur og IPCC-metodikk, ikke en universell feltmålt faktor. Sammendraget bekrefter 95 og 53 kg CO2e/daa/år for grasfangvekst og halmtilbakeføring; nyhetsoversikten bekrefter 31 og 17 prosent. Fullteksten og artikkelsiden kunne ikke åpnes i kontrollen. Derfor er delkomponentene 66/30/44/9 og øvrige prosenter 4/2/2 fra tidligere notat ikke aktivert. Prosentene i katalogen er kildeopplysninger, ikke beregningsfaktorer. Usikkerhet og varighet er ukjent, ikke null effekt. Ingen overføring til andre vekster, ingen kumulering over år, ingen summering av tiltak. Referansealternativet oppgis av bruker, men verifiseres ikke mot rapportens fullstendige baseline. Scenarioresultat er separat og midlertidig, ikke lagret i inventaret. Netto endring er negativ ved reduksjon; datamodellen støtter begge fortegn.
Metodeutkastet for biokull/fangvekster (https://doi.org/10.21350/wx6z-tt38, 2025) beskriver behov for aktivitetsdata og H/Corg; direkte lystgass kan øke samtidig som indirekte lystgass reduseres. Registreringsfelt er derfor ikke automatiske klimakreditter. Tidligere referanser er fortsatt merket med sin verifikasjonsstatus. Ingen anbefalt driftspraksis eller rangering av gårder.
