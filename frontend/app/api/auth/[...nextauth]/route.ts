import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key');

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || 'dummy_id',
      clientSecret: process.env.GITHUB_SECRET || 'dummy_secret',
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || 'dummy_id',
      clientSecret: process.env.GOOGLE_SECRET || 'dummy_secret',
    }),
    EmailProvider({
      server: process.env.EMAIL_SERVER,
      from: process.env.EMAIL_FROM || 'FlowState <noreply@flowstate.ai>',
      sendVerificationRequest: async ({ identifier, url, provider }) => {
        try {
          await resend.emails.send({
            from: provider.from as string,
            to: identifier,
            subject: "Sign in to FlowState",
            text: `Sign in here: ${url}`,
            html: `<p>Click <a href="${url}">here</a> to sign in to FlowState.</p>`,
          });
        } catch (error) {
          console.error("Resend error:", error);
          throw new Error("Failed to send verification email.");
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async session({ session, token }) {
      if (session?.user && token.sub) {
        // @ts-ignore - attaching custom ID to session
        session.user.id = token.sub;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
