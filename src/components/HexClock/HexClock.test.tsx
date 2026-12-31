import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';

import '@testing-library/jest-dom';
import HexClock from './HexClock';

const colorApiResponse = (name: string) =>
  ({
    ok: true,
    status: 200,
    json: () => Promise.resolve({ name: { value: name } }),
  }) as Response;

const colorApiUrl = (hex: string) =>
  `https://www.thecolorapi.com/id?hex=${hex}`;

const colorApiRequest = (hex: string) =>
  [colorApiUrl(hex), { referrerPolicy: 'no-referrer' }] as const;

let fetchMock: jest.Mock<ReturnType<typeof fetch>, Parameters<typeof fetch>>;

const setup = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={queryClient}>
      <HexClock />
    </QueryClientProvider>
  );
};

beforeEach(() => {
  fetchMock = jest
    .fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
    .mockResolvedValue(colorApiResponse('exotic banana'));
  global.fetch = fetchMock;
});

afterEach(() => {
  jest.useRealTimers();
});

describe('<HexClock />', () => {
  beforeEach(() => {
    setup();
  });

  it('should render color name', async () => {
    expect(screen.getByTestId('hexclock-page')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/exotic banana/)).toBeInTheDocument();
    });
  });
});

describe('Testing time with zeros', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2022-03-25T07:01:01Z'));

    setup();
  });

  it('should render time display using zeroes', () => {
    expect(screen.getByTestId('time-display')).toBeInTheDocument();
    expect(screen.getAllByText(/:01:01/)[0]).toBeInTheDocument();
  });
});

describe('Testing time with double digits', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2022-03-25T01:20:20Z'));

    setup();
  });

  it('should render time display using double digit values', () => {
    expect(screen.getByTestId('time-display')).toBeInTheDocument();
    expect(screen.getAllByText(/:20:20/)[0]).toBeInTheDocument();
  });
});

describe('Color for the displayed time', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date(2022, 2, 25, 7, 1, 1));
    fetchMock
      .mockResolvedValueOnce(colorApiResponse('first color'))
      .mockResolvedValueOnce(colorApiResponse('second color'));

    setup();
  });

  it('should paint and name the hex on display', async () => {
    expect(
      screen.getByText(/correlates to the hex value #070101\./)
    ).toBeInTheDocument();
    expect(getComputedStyle(document.body).backgroundColor).toBe(
      'rgb(7, 1, 1)'
    );
    await waitFor(() => {
      expect(
        screen.getByText('Current color: first color')
      ).toBeInTheDocument();
    });
    expect(fetchMock.mock.calls).toEqual([colorApiRequest('070101')]);
  });

  it('should follow the hex when the next second ticks', async () => {
    await waitFor(() => {
      expect(
        screen.getByText('Current color: first color')
      ).toBeInTheDocument();
    });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(
      screen.getByText(/correlates to the hex value #070102\./)
    ).toBeInTheDocument();
    expect(getComputedStyle(document.body).backgroundColor).toBe(
      'rgb(7, 1, 2)'
    );
    await waitFor(() => {
      expect(
        screen.getByText('Current color: second color')
      ).toBeInTheDocument();
    });
    expect(fetchMock.mock.calls).toEqual([
      colorApiRequest('070101'),
      colorApiRequest('070102'),
    ]);
  });
});

describe('Color API failures', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date(2022, 2, 25, 7, 1, 1));
  });

  it('shows n/a when the color API returns a non-OK response', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 503,
      json: () => Promise.resolve({ name: { value: 'server error' } }),
    } as Response);

    setup();

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalled();
    });
    await act(async () => {
      await Promise.resolve();
    });
    expect(
      screen.getByRole('heading', { name: 'Current color: n/a' })
    ).toBeInTheDocument();
    expect(screen.queryByText(/server error/)).not.toBeInTheDocument();
  });

  it('shows n/a when the color API returns a malformed payload', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ name: { value: 12 } }),
    } as Response);

    setup();

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalled();
    });
    await act(async () => {
      await Promise.resolve();
    });
    expect(
      screen.getByRole('heading', { name: 'Current color: n/a' })
    ).toBeInTheDocument();
    expect(screen.queryByText('Current color: 12')).not.toBeInTheDocument();
  });
});
