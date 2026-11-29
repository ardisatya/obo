import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const releaseDirectory=process.env.OBO_RELEASE_BUILD_DIR;
const enableSpeaking=Boolean(!releaseDirectory&&process.env.OBO_ENABLE_SPEAKING==='1');
export default defineConfig({
 plugins:[react()],
 base:'./',
 define:{__OBO_SPEAKING__:JSON.stringify(enableSpeaking)},
 ...(releaseDirectory?{build:{outDir:path.join(releaseDirectory,'dist')}}:{}),
 server:{host:'127.0.0.1',port:5173,strictPort:true},
});
