import Head from 'next/head';

import HomeScreen from '../components/TicTacToe/HomeScreen';

const TicTacToePage = () => {
  return (
    <>
      <Head>
        <title>Tic Tac Toe | Cal Corbin</title>
      </Head>
      <HomeScreen />
    </>
  );
};

export default TicTacToePage;
