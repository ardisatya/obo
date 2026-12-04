import {loadGrammarV3Guides,loadN4GrammarV3Guides} from './grammar-v3.mjs';

const n5=await loadGrammarV3Guides();
console.log(`Grammar N5 v3 valid: ${n5.unitCount} / 20 unit files · ${n5.id.size} / 132 lessons (ID: ${n5.id.size}, EN: ${n5.en.size})`);
const n4=await loadN4GrammarV3Guides();
console.log(`Grammar N4 v3 valid: ${n4.unitCount} / 20 unit files · ${n4.id.size} / 140 lessons (ID: ${n4.id.size}, EN: ${n4.en.size})`);
const warnings=[...n5.warnings,...n4.warnings];
if(warnings.length>0){
 console.log(`Warnings (${warnings.length}):`);
 for(const warning of warnings)console.log(`  - ${warning}`);
}
