import type { Metadata } from 'next';

interface PageSeo {
  title: string;
  description: string;
  image: string;
  url: string;
}

export const pageMetadata = ({
  title,
  description,
  image,
  url,
}: PageSeo): Metadata => ({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, images: image, url, type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: image },
  robots: { index: true, follow: true },
});

export const webPageJsonLd = ({ title, description, image, url }: PageSeo) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  description,
  image,
  url,
});

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json">{JSON.stringify(data)}</script>
);
