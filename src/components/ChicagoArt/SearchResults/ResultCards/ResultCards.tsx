import ArtCard from '../../ArtCard/ArtCard';
import CardSkeleton from '../../CardSkeleton/CardSkeleton';
import NoResults from '../NoResults/NoResults';

import type { ArtProps } from '../../types/ArticApi';

interface ResultCardsProps {
  art: ArtProps[];
  isLoading: boolean;
}

const ResultCards = ({ art, isLoading }: ResultCardsProps) => {
  if (isLoading) return <CardSkeleton />;
  if (!art.length) return <NoResults />;

  return art.map((item) => (
    <ArtCard
      key={item.id}
      id={item.id}
      title={item.title}
      artist_title={item.artist_title}
      artist_id={item.artist_id}
      image_id={item.image_id}
      thumbnail={item.thumbnail}
      artwork_type_title={item.artwork_type_title}
    />
  ));
};

export default ResultCards;
