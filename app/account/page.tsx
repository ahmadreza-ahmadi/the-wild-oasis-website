import { auth } from '../_lib/next-auth';

export const metadata = {
  title: 'Guest area',
};

export default async function Page() {
  const user = (await auth())?.user;

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Welcome, {user?.name}
      </h2>
    </div>
  );
}
