import { invalidJson, isRecord } from './jsonParse';

import type {
  ArtProps,
  CollectionResponse,
} from '../components/ChicagoArt/types/ArticApi';

export interface CollectionSearch {
  data: { id: number }[];
  pagination: CollectionResponse['pagination'];
}

const displayString = (value: unknown): string =>
  typeof value === 'string' ? value : '';

const optionalString = (value: unknown): string | null | undefined => {
  if (value === undefined || value === null || typeof value === 'string') {
    return value;
  }
  return undefined;
};

const optionalNumber = (value: unknown): number | null | undefined => {
  if (value === undefined || value === null || typeof value === 'number') {
    return value;
  }
  return undefined;
};

const parseThumbnail = (value: unknown): ArtProps['thumbnail'] => {
  if (value === undefined || value === null) return value;
  if (!isRecord(value)) return null;
  return {
    lqip: typeof value.lqip === 'string' ? value.lqip : undefined,
    width: typeof value.width === 'number' ? value.width : undefined,
    height: typeof value.height === 'number' ? value.height : undefined,
    alt_text: typeof value.alt_text === 'string' ? value.alt_text : undefined,
  };
};

const parseArt = (value: unknown): ArtProps | null => {
  if (!isRecord(value) || typeof value.id !== 'number') return null;
  return {
    id: value.id,
    title: displayString(value.title),
    artwork_type_title: displayString(value.artwork_type_title),
    artist_title: optionalString(value.artist_title),
    artist_id: optionalNumber(value.artist_id),
    image_id: optionalString(value.image_id),
    thumbnail: parseThumbnail(value.thumbnail),
  };
};

const isCollectionItem = (value: unknown): value is { id: number } =>
  isRecord(value) && typeof value.id === 'number';

const isPagination = (
  value: unknown
): value is CollectionResponse['pagination'] =>
  isRecord(value) &&
  typeof value.total === 'number' &&
  typeof value.limit === 'number' &&
  typeof value.offset === 'number' &&
  typeof value.total_pages === 'number' &&
  typeof value.current_page === 'number';

const isArtworkType = (value: unknown): value is { title: string } =>
  isRecord(value) && typeof value.title === 'string';

export const parseCollectionResponse = (value: unknown): CollectionSearch => {
  if (!isRecord(value) || !Array.isArray(value.data)) {
    return invalidJson();
  }
  if (!isPagination(value.pagination)) {
    return invalidJson();
  }
  return {
    data: value.data.filter(isCollectionItem).map((item) => ({ id: item.id })),
    pagination: value.pagination,
  };
};

export const parseArtworkList = (value: unknown): ArtProps[] | null => {
  if (!isRecord(value)) {
    return invalidJson();
  }
  if (value.data === null) return null;
  if (!Array.isArray(value.data)) {
    return invalidJson();
  }
  return value.data.flatMap((item) => {
    const art = parseArt(item);
    return art ? [art] : [];
  });
};

export const parseArtworkTypeTitles = (value: unknown): string[] => {
  if (!isRecord(value) || !Array.isArray(value.data)) {
    return invalidJson();
  }
  return value.data.filter(isArtworkType).map((item) => item.title);
};
