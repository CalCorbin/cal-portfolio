import artworkResponse from './fixtures/artworkResponse.json';
import artworkTypesResponse from './fixtures/artworkTypesResponse.json';
import collectionsResponse from './fixtures/collectionsResponse.json';

import type {
  CollectionResponse,
  ArtworkResponse,
  ArtworkTypesResponse,
} from '../components/ChicagoArt/types/ArticApi';

export const mockCollectionsResponse: CollectionResponse = collectionsResponse;

export const mockArtworkResponse: ArtworkResponse = artworkResponse;

export const mockArtworkTypesResponse: ArtworkTypesResponse =
  artworkTypesResponse;
