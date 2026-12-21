import Head from 'next/head';

import MineSweeper from '../components/MineSweeper/MineSweeper';

const MinesweeperPage = () => {
  return (
    <>
      <Head>
        <title>Mine Sweeper | Cal Corbin</title>
      </Head>
      <MineSweeper />
    </>
  );
};

export default MinesweeperPage;
