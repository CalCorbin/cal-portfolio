import { getAnalytics, isSupported } from 'firebase/analytics';
import { initializeApp, getApps, getApp } from 'firebase/app';

const config = {
  apiKey: 'AIzaSyBl3Ux6RuBPabvRc5tZtSREGPmogmipIGM',
  authDomain: 'cal-portfolio-c40aa.firebaseapp.com',
  databaseURL: 'https://cal-portfolio-c40aa.firebaseio.com',
  projectId: 'cal-portfolio-c40aa',
  storageBucket: 'cal-portfolio-c40aa.firebasestorage.app',
  messagingSenderId: '200093543015',
  appId: '1:200093543015:web:4b0b756e5b3b60467002c2',
  measurementId: 'G-TWNDCZ16ZP',
};

const app = getApps().length ? getApp() : initializeApp(config);

const initializeAnalytics = async () => {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return (await isSupported()) ? getAnalytics(app) : null;
  } catch {
    return null;
  }
};

export { initializeAnalytics };
