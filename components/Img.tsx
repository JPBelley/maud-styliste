import NextImage, { type ImageProps } from 'next/image';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * next/image n'applique pas le `basePath` au `src` quand les images sont
 * `unoptimized` (le cas en export statique). Sans ce préfixe, aucune photo ne
 * s'affiche sur une project page GitHub (username.github.io/<repo>/).
 */
export default function Img({ src, ...rest }: Omit<ImageProps, 'src'> & { src: string }) {
  return <NextImage src={`${BASE}${src}`} {...rest} />;
}
