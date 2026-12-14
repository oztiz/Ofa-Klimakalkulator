(function(root){
"use strict";
// Forskningsgrunnlag fra overvåkingen, ikke aktive faktorer. Se METODE.md.
const references=[
  {
    "id": "fish",
    "date": "2026-09-30",
    "description": "NIBIO fiskeslam; total og tilgjengelig N/P må skilles",
    "url": "https://www.nibio.no",
    "status": "research",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "grass",
    "date": "2026-10-14",
    "description": "IMPRESS: nitrogenutnyttelse i eng; ikke direkte N2O-faktor",
    "url": "https://doi.org/10.21350/cgws-xq20",
    "status": "research",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "land",
    "date": "2026-10-07",
    "description": "Arealbruksendringer 2010–2024",
    "url": "https://www.nibio.no",
    "status": "research",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "cover",
    "date": "2026-10-16",
    "description": "CAPTURE: 27 ± 12 kg C/daa/år; kun scenario, ikke validert generell faktor",
    "url": "https://www.nibio.no/prosjekter/fangvekster-som-klimatiltak-i-norsk-kornproduksjon",
    "status": "scenario",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "ssb",
    "date": "2026-12-04",
    "description": "Nasjonal referanse 2025: rapportert avrundet 4,4 Mt CO2e, ikke gårdsfaktor",
    "url": "https://www.ssb.no/jord-skog-jakt-og-fiskeri/jordbruk/artikler/framleis-stabile-utslepp-fra-jordbruket-i-2025",
    "status": "reference",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "satellite",
    "date": "2026-12-07",
    "description": "336171: satellittbasert nitrogenoverskudd i eng; ikke validert for korn",
    "url": "https://www.landbruksdirektoratet.no/nb/prosjektmidler/prosjekter-og-resultater/forskningsmidlene-for-jordbruk-og-matindustri/satellitten-viser-hvor-nitrogenet-gar-tapt-bonden-sparer-gjodsel-og-miljoet",
    "status": "planned",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "nature",
    "date": "2026-12-10",
    "description": "Naturregnskap: lager, lagerendring og økosystemtype separat",
    "url": "https://nibio.no/nyheter/2026/naturen-i-norge-far-sitt-eget-regnskap",
    "status": "research",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "faba",
    "date": "2026-12-07",
    "description": "336264 FABa LAB: fiksering, drensvann, N2O, jord og vær",
    "url": "https://www.landbruksdirektoratet.no/nb/prosjektmidler/prosjekter-og-resultater/forskningsmidlene-for-jordbruk-og-matindustri/feltlaboratorium-for-nitrogenstrommer-i-akerbonnedyrking",
    "status": "planned",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "breeding",
    "date": "2026-12-07",
    "description": "336253: avl, intensitet og dobbeltregning",
    "url": "https://www.landbruksdirektoratet.no/nb/prosjektmidler/prosjekter-og-resultater/forskningsmidlene-for-jordbruk-og-matindustri/synliggjoring-av-avl-som-tiltak-i-klimagassregnskapet",
    "status": "planned",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "soil2milk",
    "date": null,
    "description": "NMBU Soil2Milk: N2O, metan, fiksering",
    "url": "https://www.nmbu.no/forskning/prosjekter/soil2milk",
    "status": "planned",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  },
  {
    "id": "nox2n",
    "date": null,
    "description": "NMBU NOX2N: biologisk lystgassreduksjon",
    "url": "https://www.nmbu.no/forskning/prosjekter/nox2n",
    "status": "planned",
    "verification": "Tidligere overvåkingsnotat; primærkilde og lisens må kontrolleres før faktoraktivering"
  }
];
references.push({id:"wheat-measures",date:"2026",description:"Henriksen, Seehusen, Byers og Borg: modellberegnede tiltak i mathvete",url:"https://doi.org/10.21350/g3jw-8d37",status:"scenario",verification:"NIBIOs publikasjonsoversikt og sammendrag kontrollert 2026-12-14; fulltekst ikke tilgjengelig i kontrollen"},{id:"biochar-cover-method",date:"2025",description:"Første metodeutkast for biokull og fangvekster, ikke vedtatt faktor",url:"https://doi.org/10.21350/wx6z-tt38",status:"research",verification:"NIBIOs sammendrag kontrollert 2026-12-14"});
const units={
field:{area:"daa"}, crop:{harvest:"kg",moisture:"%",harvestN:"kg N",clover:"%",standAge:"år"},
fertilizer:{totalN:"kg N",availableN:"kg N",totalP:"kg P",availableP:"kg P",totalK:"kg K",mineralN:"kg N"},
nitrogen:{fixation:"kg N",deposition:"kg N",seedN:"kg N",drainLoss:"kg N",ammonia:"kg NH3-N"},
soil:{organicCarbon:"%",depth:"cm",bulkDensity:"kg/m3",moisture:"%",temperature:"°C"},
weather:{rain:"mm",temperature:"°C"}, satellite:{estimatedHarvestN:"kg N"},
carbon:{carbonStock:"kg C",soilCarbonStock:"kg C",biomassCarbonStock:"kg C",carbonStockChange:"kg C/år",netCO2Removal:"kg CO2/år",primaryCarbonStorage:"kg C/år"},
emission:{directN2O:"kg N2O",indirectN2O:"kg N2O",methane:"kg CH4",avoidedCO2e:"kg CO2e"},
energy:{diesel:"L",electricity:"kWh"}, livestock:{product:"kg",emission:"kg CO2e"},
measure:{coverArea:"daa",biochar:"kg",carbonContent:"%",nitrogenReduction:"kg N",treatedArea:"daa",yieldImpact:"kg/daa",dieselDelta:"L",carbonDelta:"kg C/år",directN2ODelta:"kg N2O",indirectN2ODelta:"kg N2O",netEmissionDelta:"kg CO2e/år",effectDuration:"år",hCorg:"mol/mol"},
reference:{nationalEmissions:"kg CO2e"}
};
// Records use stable IDs, explicit scope, provenance, method version and nullable measurements.
// Carbon changes and temperature can be signed. Unknown is null, never zero.
const signed=new Set(["carbonStockChange","netCO2Removal","temperature","avoidedCO2e","yieldImpact","dieselDelta","carbonDelta","directN2ODelta","indirectN2ODelta","netEmissionDelta"]);
function empty(){return {version:1,records:[]};}
function validate(model,year){
 if(!model||model.version!==1||!Array.isArray(model.records))throw Error("Ukjent forskningsdatamodell.");
 const ids=new Set();
 for(const r of model.records){
  if(!r||typeof r.id!=="string"||!r.id.trim()||ids.has(r.id))throw Error("Manglende eller duplisert post-ID.");
  ids.add(r.id);
  if(!Object.hasOwn(units,r.kind)||!Number.isInteger(r.year)||r.year!==year)throw Error("Ugyldig posttype eller år.");
  if(!["field","farm","national"].includes(r.scope)|| (r.scope==="field"&&(!r.fieldId||typeof r.fieldId!=="string")))throw Error("Ugyldig systemgrense/skifte.");
  if((r.kind==="reference")!==(r.scope==="national"))throw Error("Nasjonale referanser skal holdes separat.");
  if(typeof r.source!=="string"||!r.source.trim()||typeof r.methodVersion!=="string"||!r.methodVersion.trim()||!["measured","user_reported","estimated","scenario"].includes(r.evidence))throw Error("Mangler kilde, metodeversjon eller datagrunnlag.");
  if(!r.values||typeof r.values!=="object"||Array.isArray(r.values))throw Error("Mangler måleverdier.");
  for(const [k,v] of Object.entries(r.values)){
   if(!Object.hasOwn(units[r.kind],k)|| (v!==null&&(typeof v!=="number"||!Number.isFinite(v)||(!signed.has(k)&&v<0))))throw Error("Ugyldig måleverdi: "+k);
   if(v!==null&&units[r.kind][k]==="%"&&v>100)throw Error("Prosent over 100.");
  }
  for(const [a,t] of [["availableN","totalN"],["availableP","totalP"],["mineralN","totalN"]])if(r.values[a]!=null&&r.values[t]!=null&&r.values[a]>r.values[t])throw Error("Tilgjengelig mengde overstiger total.");
  if(r.uncertainty!=null&&(!Number.isFinite(r.uncertainty)||r.uncertainty<0))throw Error("Ugyldig usikkerhet.");
 }
 return model;
}
// No implicit conversion between N2O-N and N2O; no inferred losses from N surplus.
// No research records are added to the existing emissions subtotal.
root.OFAResearch={empty,validate,units,references};
if(typeof module!=="undefined")module.exports=root.OFAResearch;
})(globalThis);
