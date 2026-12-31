export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const invalidJson = (): never => {
  throw new Error('Invalid JSON response');
};
