import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.farhanmotor.diagnosis',
  appName: 'Farhan Motor',
  webDir: 'dist',
  server: {
    // Pakai URL production Vercel agar APK tetap terhubung ke API
    url: 'https://farhan-ban-diagnosis.vercel.app',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#094799',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#094799',
      showSpinner: false,
    },
  },
};

export default config;
