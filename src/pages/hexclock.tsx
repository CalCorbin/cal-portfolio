import Head from 'next/head';

import HexClock from '../components/HexClock/HexClock';

const HexClockPage = () => {
  return (
    <>
      <Head>
        <title>HexClock | Cal Corbin</title>
      </Head>
      <HexClock />
    </>
  );
};

export default HexClockPage;
