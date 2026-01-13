import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'italy-shop-app',
  webDir: 'dist',
  server: {
    url: 'http://192.168.8.174:8100',
    cleartext: true
  }
};

export default config;
