import { useQuery } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';

import App from './pages/_app';

import type { AppProps } from 'next/app';

jest.mock('./components/Firebase/firebase', () => ({
  initializeAnalytics: () => Promise.resolve(null),
}));

const fetchPage = jest.fn((page: string) => Promise.resolve(`${page} data`));

const Page = ({ page }: { page: string }) => {
  const { data } = useQuery({
    queryKey: [page],
    queryFn: () => fetchPage(page),
  });
  return <p>{data ?? 'loading'}</p>;
};

const visit = (page: string) =>
  ({ Component: Page, pageProps: { page } }) as AppProps;

const setup = () => render(<App {...visit('home')} />);

describe('App', () => {
  it('serves a revisited page from cache instead of refetching', async () => {
    const { rerender } = setup();
    await screen.findByText('home data');

    rerender(<App {...visit('about')} />);
    await screen.findByText('about data');

    rerender(<App {...visit('home')} />);
    screen.getByText('home data');

    expect(fetchPage.mock.calls).toEqual([['home'], ['about']]);
  });
});
