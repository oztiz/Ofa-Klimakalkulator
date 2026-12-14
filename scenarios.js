(function(root){
"use strict";
// NIBIO Henriksen et al. 2026, DOI 10.21350/g3jw-8d37.
// Abstract confirms annual net effects; news index confirms percentages for cover/straw.
// Other numerical components are not independently verified and remain inactive.
const source="https://doi.org/10.21350/g3jw-8d37";
const catalog=Object.freeze([
{id:"grass-cover",label:"Gras som fangvekst",netReduction:95,reportedPercent:31},
{id:"straw-return",label:"Halmtilbakeføring",netReduction:53,reportedPercent:17},
{id:"compaction",label:"Redusert jordpakking",netReduction:null,reportedPercent:null},
{id:"tillage",label:"Endret jordarbeiding",netReduction:null,reportedPercent:null},
{id:"precision-n",label:"Stedsspesifikk gjødsling",netReduction:null,reportedPercent:null}
].map(x=>Object.freeze({...x,source,methodVersion:"nibio-wheat-2026-abstract-v1",status:x.netReduction===null?"qualitative":"scenario",applicableCrops:["spring-food-wheat"],soilConstraints:"Mineraljord; fullstendige forsøksforutsetninger må kontrolleres",effectDuration:null,overlapGroup:"soil-n-carbon",uncertainty:null,unit:"kg CO2e/daa/year"})));
// Positive delta means increased emissions, negative means reduced emissions.
// No extrapolation to farm inventory; no summing measures or automatic multi-year projections.
function compare({id,area,baselineId,crop,acknowledged}){
 const m=catalog.find(x=>x.id===id);
 if(!m||m.netReduction===null)throw Error("Ingen verifisert tallverdi for dette tiltaket.");
 if(crop!=="spring-food-wheat"||acknowledged!==true)throw Error("Kun illustrasjon av rapportens vårhvete-scenario; bekreft forutsetningene.");
 if(typeof baselineId!=="string"||!baselineId.trim())throw Error("Beskriv referansealternativet.");
 if(typeof area!=="number"||!Number.isFinite(area)||area<0)throw Error("Ugyldig areal.");
 const delta=-area*m.netReduction;
 if(!Number.isFinite(delta))throw Error("Areal utenfor beregningsområdet.");
 return {id,area,baselineId,crop,annualDeltaKgCO2e:delta,source,methodVersion:m.methodVersion,uncertainty:null,inventoryEligible:false,combinedEligible:false};
}
root.OFAScenarios={catalog,compare};if(typeof module!=="undefined")module.exports=root.OFAScenarios;
})(globalThis);
