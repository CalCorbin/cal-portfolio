import Head from 'next/head';

interface MetaDataTagsProps {
  title: string;
  description: string;
  image: string;
  url: string;
  jsonLd?: object;
}

const MetaDataTags = ({
  title,
  description,
  image,
  url,
  jsonLd,
}: MetaDataTagsProps) => {
  const structuredData = jsonLd ?? {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    image,
    url,
  };

  return (
    <Head>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="UTF-8" />
      <title>{title}</title>
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta httpEquiv="content-language" content="en" />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <link rel="icon" href="/favicon.ico" />
      <meta name="robots" content="index, follow" />
    </Head>
  );
};

export default MetaDataTags;
