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
