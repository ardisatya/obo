import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const releaseDirectory=process.env.OBO_RELEASE_BUILD_DIR;
const androidPoc=process.env.OBO_TARGET==='android';
const enableSpeaking=Boolean(!releaseDirectory&&!androidPoc&&process.env.OBO_ENABLE_SPEAKING==='1');
export default defineConfig({
 plugins:[react()],
 resolve:{dedupe:['react','react-dom']},
 base:'./',
 define:{
  __OBO_SPEAKING__:JSON.stringify(enableSpeaking),
  __OBO_ANDROID_POC__:JSON.stringify(androidPoc),
 },
 ...(releaseDirectory?{build:{outDir:path.join(releaseDirectory,'dist')}}:androidPoc?{build:{outDir:'dist-android'}}:{}),
 server:{host:'0.0.0.0',port:3000,hmr:false},
});
