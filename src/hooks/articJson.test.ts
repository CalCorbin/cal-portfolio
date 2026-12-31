import {
  parseArtworkList,
  parseArtworkTypeTitles,
  parseCollectionResponse,
} from './articJson';

const untitledBookFromLiveApi = {
  id: 272623,
  title: null,
  thumbnail: {
    lqip: 'data:image/gif;base64,R0lGODlhBwAFAPUAAJqXkKKfl7SsnLGsprmxo7mxpbu5s7+6tcG5rcC5r8O9ssa8scW+scO8tMC8t8W/tsjBssjAtszEt8nEvMzFvczHw83JxtLKwdTNy9zTydrUztzWzdzUzt/X0uDY0+Lb0uPa1wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACH5BAAAAAAALAAAAAAHAAUAAAYhQA8GtIh4MhpLB6EYODgVTgEwQHAcB0LAILlMKALIYxEEADs=',
    width: 2975,
    height: 2089,
    alt_text: 'Japanese Books',
  },
  artwork_type_title: 'Book',
  artist_id: null,
  artist_title: null,
  image_id: '951ac9e2-38d5-c5e3-2297-7ea6395834fc',
};

const tileWithoutArtworkTypeFromLiveApi = {
  id: 11839,
  title: 'Octagonal Tile with a Running Antelope',
  thumbnail: {
    lqip: 'data:image/gif;base64,R0lGODlhBQAFAPQAAGmbl2yblnehmXqimmmhpmukrXWkonOkpHSqsomtqZW4tKCzo6y9rrbCtL7Fs7nEtbzFt7TEubvLwMPPwsrRwvLr3PXu4fbv4ffx5QAAAAAAAAAAAAAAAAAAAAAAAAAAACH5BAAAAAAAIf8LSW1hZ2VNYWdpY2sOZ2FtbWE9MC40NTQ1NDUALAAAAAAFAAUAAAUVYCApE+YIxUAtB2IwD0AE0NUkURUCADs=',
    width: 3000,
    height: 2773,
    alt_text:
      'A work made of molded ceramic tile with relief decoration beneath an opaque light turquoise-blue glaze.',
  },
  artwork_type_title: null,
  artist_id: 29882,
  artist_title: 'Islamic',
  image_id: '0082e09e-1ba6-421a-b1cc-2d67d0630356',
};

describe('articJson parsers', () => {
  it('keeps a live artwork whose title is null', () => {
    expect(parseArtworkList({ data: [untitledBookFromLiveApi] })).toEqual([
      {
        ...untitledBookFromLiveApi,
        title: '',
      },
    ]);
  });

  it('keeps a live artwork whose artwork_type_title is null', () => {
    expect(
      parseArtworkList({ data: [tileWithoutArtworkTypeFromLiveApi] })
    ).toEqual([
      {
        ...tileWithoutArtworkTypeFromLiveApi,
        artwork_type_title: '',
      },
    ]);
  });

  it('skips an artwork without a numeric id and keeps the rest of the page', () => {
    expect(
      parseArtworkList({
        data: [
          { id: 'not-a-number', title: 'UNTRUSTED PAYLOAD' },
          untitledBookFromLiveApi,
        ],
      })
    ).toEqual([
      {
        ...untitledBookFromLiveApi,
        title: '',
      },
    ]);
  });

  it('rejects an artwork payload whose top-level shape is wrong', () => {
    expect(() => parseArtworkList({ data: 'UNTRUSTED PAYLOAD' })).toThrow(
      'Invalid JSON response'
    );
  });

  it('skips a search hit without a numeric id', () => {
    expect(
      parseCollectionResponse({
        data: [{ id: 272623 }, { id: 'bad' }],
        pagination: {
          total: 1,
          limit: 12,
          offset: 0,
          total_pages: 1,
          current_page: 1,
        },
      })
    ).toEqual({
      data: [{ id: 272623 }],
      pagination: {
        total: 1,
        limit: 12,
        offset: 0,
        total_pages: 1,
        current_page: 1,
      },
    });
  });

  it('rejects a search payload whose pagination is not numeric', () => {
    expect(() =>
      parseCollectionResponse({
        data: [{ id: 272623 }],
        pagination: { total: '1' },
      })
    ).toThrow('Invalid JSON response');
  });

  it('skips an artwork type without a string title', () => {
    expect(
      parseArtworkTypeTitles({
        data: [{ title: 'Book' }, { title: null }, {}],
      })
    ).toEqual(['Book']);
  });
});
