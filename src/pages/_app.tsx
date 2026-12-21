import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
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

const App = ({ Component, pageProps }: AppProps) => {
  const httpLink = new HttpLink({
    uri: 'https://main--spacex-l4uc6p.apollographos.net/graphql',
  });

  const apolloClient = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });

  const queryClient = new QueryClient();

  return (
    <ApolloProvider client={apolloClient}>
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
      </QueryClientProvider>
    </ApolloProvider>
  );
};

export default App;
