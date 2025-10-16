import Image from 'next/image';
import Link from 'next/link';
import { auth } from '../_lib/next-auth';

export default async function Navigation() {
  const user = (await auth())?.user;

  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-accent-400 transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent-400 transition-colors"
          >
            About
          </Link>
        </li>
        <li className="flex items-center gap-4">
          {user?.image && (
            <Image
              src={user.image}
              width={32}
              height={32}
              alt={user.name || 'Profile picture'}
              className="rounded-full"
              referrerPolicy="no-referrer"
            />
          )}
          <Link
            href="/account"
            className="hover:text-accent-400 transition-colors"
          >
            Guest area
          </Link>
        </li>
      </ul>
    </nav>
  );
}
