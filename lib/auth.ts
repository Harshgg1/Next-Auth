import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";
import DiscordProvider from "next-auth/providers/discord";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

export const Next_Auth = {
  adapter: PrismaAdapter(prisma),
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    Credentials({
      name: "email",
      credentials: {
        username: { label: "email", type: "text", placeholder: "Email" },
        password: {
          label: "password",
          type: "password",
          placeholder: "Password",
        },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user) {
          return null;
        }
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? "",
        };
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,

      callbacks: {
        signIn: ({ user }: any) => {
            if (user.email == "abc") {
                return false;
            }
            return true;
        },
        async jwt({ token, user }: any) {
            console.log(token);
            token.userId = token.sub;
            return token;
        },
  //       async session({ session, token }) {
  // if (session.user) {
  //   session.user.id = token.userId as string;
  //   session.user.role = token.role as string;
  //   session.user.provider = token.provider as string;
  // }

  // return session;
// }
    },

  //    events: {
  //   async signIn({ user }) {
  //     await prisma.session.deleteMany({
  //       where: {
  //         userId: user.id,
  //       },
  //     })
  //   },
  // },





};
