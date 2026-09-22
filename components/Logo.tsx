import Img from '@/components/Img';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link className="logo" href="/">
      <Img src="/img/logo.png" alt="Maud — styliste personnelle" width={310} height={147} priority />
    </Link>
  );
}
