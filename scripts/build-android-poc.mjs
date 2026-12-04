import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const buildApk = process.argv.includes('--apk');
const outDir = path.join(root, 'dist-android');
const pocAssetsDir = path.join(outDir, 'poc-assets');

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...options,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function resolveJavaHome() {
  if (process.env.JAVA_HOME && fs.existsSync(path.join(process.env.JAVA_HOME, 'bin', 'java.exe'))) {
    return process.env.JAVA_HOME;
  }
  const candidates = [
    'C:\\Program Files\\Android\\Android Studio\\jbr',
    'C:\\Program Files\\Android\\Android Studio\\jre',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, 'bin', 'java.exe'))) {
      return candidate;
    }
  }
  return '';
}

function resolveAndroidSdk() {
  const fromEnv = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
  if (fromEnv && fs.existsSync(fromEnv)) return fromEnv;
  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const fallback = path.join(localAppData, 'Android', 'Sdk');
    if (fs.existsSync(fallback)) return fallback;
  }
  return '';
}

console.log('[obo:android] Building Vite bundle for Android PoC...');
run('npx', ['vite', 'build', '--logLevel', 'warn'], {
  env: { ...process.env, OBO_TARGET: 'android' },
});

console.log('[obo:android] Staging PoC offline assets (sample.epub, n5.json)...');
fs.mkdirSync(pocAssetsDir, { recursive: true });
for (const [srcRel, destName] of [
  ['resources/sample.epub', 'sample.epub'],
  ['resources/learn/n5.json', 'n5.json'],
]) {
  const srcPath = path.join(root, srcRel);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing required PoC asset: ${srcRel}`);
  }
  fs.copyFileSync(srcPath, path.join(pocAssetsDir, destName));
}

const androidDir = path.join(root, 'android');
if (!fs.existsSync(androidDir)) {
  console.log('[obo:android] Initializing Capacitor Android project...');
  run('npx', ['cap', 'add', 'android']);
}

console.log('[obo:android] Syncing web assets to Android project...');
run('npx', ['cap', 'sync', 'android']);

if (buildApk) {
  const javaHome = resolveJavaHome();
  const androidSdk = resolveAndroidSdk();
  if (!javaHome) {
    console.error('[obo:android] JAVA_HOME not found. Install JDK 21 or Android Studio.');
    process.exit(1);
  }
  if (!androidSdk) {
    console.error('[obo:android] ANDROID_HOME not found. Install Android SDK.');
    process.exit(1);
  }

  const localProperties = path.join(androidDir, 'local.properties');
  const escapedSdk = androidSdk.replaceAll('\\', '\\\\').replaceAll(':', '\\:');
  fs.writeFileSync(localProperties, `sdk.dir=${escapedSdk}\n`, 'utf8');

  const env = {
    ...process.env,
    JAVA_HOME: javaHome,
    ANDROID_HOME: androidSdk,
    ANDROID_SDK_ROOT: androidSdk,
    PATH: `${path.join(javaHome, 'bin')}${path.delimiter}${process.env.PATH ?? ''}`,
  };

  console.log(`[obo:android] Building debug APK using JAVA_HOME=${javaHome}`);
  const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
  run(gradlew, ['assembleDebug'], { cwd: androidDir, env });

  const apkPath = path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
  if (fs.existsSync(apkPath)) {
    const sizeMb = (fs.statSync(apkPath).size / (1024 * 1024)).toFixed(2);
    console.log(`[obo:android] SUCCESS: ${apkPath} (${sizeMb} MB)`);
  }
}
