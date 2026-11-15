/** All authored units in canonical order; this manifest is bound to editorial approval. */
export const unitFiles=["u01.mjs","u02.mjs","u03.mjs","u04.mjs","u05.mjs","u06.mjs","u07.mjs","u08.mjs","u09.mjs","u10.mjs","u11.mjs","u12.mjs","u13.mjs","u14.mjs","u15.mjs","u16.mjs","u17.mjs","u18.mjs","u19.mjs","u20.mjs"];
export const authoredFiles=['content/learn/lexicon/index.mjs',...unitFiles.map(file=>'content/learn/lexicon/'+file)];
export const unitSources=await Promise.all(unitFiles.map(async(file,index)=>{
 const authored=(await import('./'+file)).default,id='U'+String(index+1).padStart(2,'0');
 if(!authored||authored.readyUnits?.length!==1||authored.readyUnits[0]!==id||!Array.isArray(authored.vocabulary)||!Array.isArray(authored.kanji))throw Error('Struktur sumber lexicon tidak sesuai: '+file);
 return {file,authored};
}));
export default {
 readyUnits:unitSources.flatMap(unit=>unit.authored.readyUnits),
 vocabulary:unitSources.flatMap(unit=>unit.authored.vocabulary),
 kanji:unitSources.flatMap(unit=>unit.authored.kanji),
};

