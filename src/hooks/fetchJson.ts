const fetchJson = async <T>(
  url: string,
  parse: (value: unknown) => T
): Promise<T> => {
  const response = await fetch(url, { referrerPolicy: 'no-referrer' });
  if (!response.ok) {
    throw new Error(`Request to ${url} failed with status ${response.status}`);
  }
  return parse(await response.json());
};

export default fetchJson;
