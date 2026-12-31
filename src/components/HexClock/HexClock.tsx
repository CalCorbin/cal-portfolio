'use client';

import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

import Header from '../../components/Header/Header';
import fetchJson from '../../hooks/fetchJson';
import { invalidJson, isRecord } from '../../hooks/jsonParse';
import styles from './HexClock.module.css';

const padToTwoDigits = (value: number) => String(value).padStart(2, '0');

const readTime = () => {
  const now = new Date();
  return [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map(padToTwoDigits)
    .join(':');
};

const readServerTime = () => null;

const subscribeToSeconds = (onTick: () => void) => {
  const interval = setInterval(onTick, 1000);
  return () => {
    clearInterval(interval);
  };
};

const parseColorName = (value: unknown): string => {
  if (!isRecord(value) || !isRecord(value.name)) {
    return invalidJson();
  }
  if (typeof value.name.value !== 'string') {
    return invalidJson();
  }
  return value.name.value;
};

const fetchColorName = (hex: string) =>
  fetchJson(`https://www.thecolorapi.com/id?hex=${hex}`, parseColorName);

const HexClock = () => {
  const time = useSyncExternalStore<string | null>(
    subscribeToSeconds,
    readTime,
    readServerTime
  );
  const hex = time?.replaceAll(':', '');
  const { data: colorName = 'n/a' } = useQuery({
    queryKey: ['colorName', hex],
    queryFn: hex ? () => fetchColorName(hex) : skipToken,
    staleTime: Infinity,
    placeholderData: keepPreviousData,
  });

  return (
    <div
      data-testid="hexclock-page"
      id="hex"
      className={styles['hexclock-page']}
    >
      {hex ? <style>{`body { background: #${hex}; }`}</style> : null}
      <Header
        title="HexClock"
        repoLink="https://github.com/CalCorbin/cal-portfolio/blob/main/src/components/HexClock/HexClock.tsx"
        useDarkMode
      />
      <div className={styles['hex-content']}>
        <div className={styles['time-text']} data-testid="time-display">
          {time}
        </div>
        <h1>Current color: {colorName}</h1>
        <p>
          This clock actively updates the page background color based on what
          time it is.
        </p>
        <p>
          Currently the time is {time} which correlates to the hex value #{hex}.
        </p>
      </div>
    </div>
  );
};

export default HexClock;
