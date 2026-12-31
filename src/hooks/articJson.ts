import { invalidJson, isRecord } from './jsonParse';

import type {
  ArtProps,
  CollectionResponse,
} from '../components/ChicagoArt/types/ArticApi';

export interface CollectionSearch {
  data: { id: number }[];
  pagination: CollectionResponse['pagination'];
}

const isOptionalString = (value: unknown): value is string | null | undefined =>
  value === undefined || value === null || typeof value === 'string';

const isOptionalNumber = (value: unknown): value is number | null | undefined =>
  value === undefined || value === null || typeof value === 'number';

const isThumbnail = (value: unknown): value is ArtProps['thumbnail'] => {
  if (value === undefined || value === null) return true;
  if (!isRecord(value)) return false;
  return (
    isOptionalString(value.lqip) &&
    isOptionalNumber(value.width) &&
    isOptionalNumber(value.height) &&
    isOptionalString(value.alt_text)
  );
};

const isArt = (value: unknown): value is ArtProps => {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'number' &&
    typeof value.title === 'string' &&
    typeof value.artwork_type_title === 'string' &&
    isOptionalString(value.artist_title) &&
    isOptionalNumber(value.artist_id) &&
    isOptionalString(value.image_id) &&
    isThumbnail(value.thumbnail)
  );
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
  if (!value.data.every(isCollectionItem)) {
    return invalidJson();
  }
  if (!isPagination(value.pagination)) {
    return invalidJson();
  }
  return { data: value.data, pagination: value.pagination };
};

export const parseArtworkList = (value: unknown): ArtProps[] | null => {
  if (!isRecord(value)) {
    return invalidJson();
  }
  if (value.data === null) return null;
  if (!Array.isArray(value.data) || !value.data.every(isArt)) {
    return invalidJson();
  }
  return value.data;
};

export const parseArtworkTypeTitles = (value: unknown): string[] => {
  if (
    !isRecord(value) ||
    !Array.isArray(value.data) ||
    !value.data.every(isArtworkType)
  ) {
    return invalidJson();
  }
  return value.data.map((item) => item.title);
};
