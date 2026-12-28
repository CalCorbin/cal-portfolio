import { logEvent } from 'firebase/analytics';

import { initializeAnalytics } from './components/Firebase/firebase';

const logInitialPageView = async () => {
  const analytics = await initializeAnalytics();
  if (analytics) {
    logEvent(analytics, 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname,
    });
  }
};

void logInitialPageView();
