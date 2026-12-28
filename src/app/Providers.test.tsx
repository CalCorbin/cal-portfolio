import { useQuery } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';

import Providers from './Providers';

const fetchPage = jest.fn((page: string) => Promise.resolve(`${page} data`));

const Page = ({ page }: { page: string }) => {
  const { data } = useQuery({
    queryKey: [page],
    queryFn: () => fetchPage(page),
  });
  return <p>{data ?? 'loading'}</p>;
};

const visit = (page: string) => (
  <Providers>
    <Page page={page} />
  </Providers>
);

describe('Providers', () => {
  it('serves a revisited page from cache instead of refetching', async () => {
    const { rerender } = render(visit('home'));
    await screen.findByText('home data');

    rerender(visit('about'));
    await screen.findByText('about data');

    rerender(visit('home'));
    screen.getByText('home data');

    expect(fetchPage.mock.calls).toEqual([['home'], ['about']]);
  });
});
