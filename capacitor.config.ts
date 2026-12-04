import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.obo.reader',
  appName: 'Obo',
  webDir: 'dist-android',
  android: {
    allowMixedContent: false,
  },
};

export default config;
