import Img from '@/components/Img';
import Link from 'next/link';

/** Tuile carrée du bandeau « Forfaits et tarifs » avec son libellé en surimpression. */
export default function Tile({
  href,
  src,
  alt,
  label,
}: {
  href: string;
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <Link className="tile" href={href}>
      <Img src={src} alt={alt} width={760} height={760} />
      <span>{label}</span>
    </Link>
  );
}
