import { _electron as electron } from '@playwright/test';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import os from 'node:os';

const root=process.cwd();
const executable=path.join(root,'release/win-unpacked/Obo.exe');
const version=JSON.parse(await readFile(path.join(root,'package.json'),'utf8')).version;
const installer=path.join(root,`release/Obo Setup ${version}.exe`);
const prefix=path.join(os.tmpdir(),'obo-page-loop-');
const dataPath=await mkdtemp(prefix);
let application;
try {
 application=await electron.launch({executablePath:executable,args:[`--user-data-dir=${dataPath}`]});
 const page=await application.firstWindow();await page.waitForLoadState('domcontentloaded');
 const favicon=await page.evaluate(async()=>{
  const href=document.querySelector('link[rel="icon"]')?.href;if(!href)throw Error('Missing favicon');
  const image=new Image();image.src=href;await image.decode();return {width:image.naturalWidth,height:image.naturalHeight,url:new URL(href).protocol};
 });
 if(favicon.width!==32 || favicon.height!==32 || favicon.url!=='file:')throw Error('Invalid/offline favicon');
 const window=await application.browserWindow(page);
 const handle=await window.evaluate(win=>{const buffer=win.getNativeWindowHandle();return (buffer.length===8?buffer.readBigUInt64LE():BigInt(buffer.readUInt32LE())).toString();});
 const output=execFileSync('powershell',['-NoProfile','-ExecutionPolicy','Bypass','-File',path.join(root,'scripts/inspect-windows-icon.ps1'),'-Executable',executable,'-Installer',installer,'-WindowHandleText',handle],{encoding:'utf8',windowsHide:true});
 process.stdout.write(output);console.log('Packaged Page Loop window handle, embedded icons and offline 32px favicon verified.');
} finally {
 await application?.close();
 if(!path.resolve(dataPath).startsWith(path.resolve(prefix)))throw Error('Unexpected temporary data directory');
 await rm(dataPath,{recursive:true,force:true});
}
