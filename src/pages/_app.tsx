import { config } from '@fortawesome/fontawesome-svg-core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { logEvent } from 'firebase/analytics';

import { initializeAnalytics } from '../components/Firebase/firebase';

import type { AppProps } from 'next/app';
import '@fortawesome/fontawesome-svg-core/styles.css';
import '../globals.css';

config.autoAddCss = false;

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

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: Infinity } },
});

const App = ({ Component, pageProps }: AppProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      <Component {...pageProps} />
    </QueryClientProvider>
  );
};

export default App;
