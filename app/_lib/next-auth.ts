import NextAuth, { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import { getGuestService, createGuestService } from '../_services/guests';

const authConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_CLIENT_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    authorized: ({ auth }) => !!auth?.user,
    async signIn({ user: { email, name } }) {
      try {
        const existingGuest = await getGuestService(email!);

        if (!existingGuest) {
          await createGuestService({ email: email!, fullName: name! });
        }

        return true;
      } catch {
        return false;
      }
    },
    async session({ session }) {
      const guest = await getGuestService(session.user.email);
      if (guest) session.user.id = guest.id.toString();
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
} satisfies NextAuthConfig;

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authConfig);
