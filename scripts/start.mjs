import {spawn} from 'node:child_process';
import electron from 'electron';
import {buildLearnPreview} from './build-learn-preview.mjs';

// A new process rereads authored modules on every local application launch.
await buildLearnPreview();
await import('./build-electron.mjs');
const child=spawn(electron,['.'],{stdio:'inherit',env:{...process.env,OBO_LEARN_PREVIEW:'1'}});
child.on('error',error=>{console.error(error.message);process.exitCode=1;});
child.on('exit',code=>{process.exitCode=code??1;});
