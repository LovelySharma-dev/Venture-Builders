import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: "DummyJSON",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
  const res = await axios.post(
  "https://dummyjson.com/auth/login",
  {
    username: credentials?.username,
    password: credentials?.password,
  },
  { headers: { "Content-Type": "application/json" } }
);

if (res.data.accessToken) {
  return {
    id: String(res.data.id),
    name: `${res.data.firstName} ${res.data.lastName}`,
    email: res.data.email,
    image: res.data.image,
    accessToken: res.data.accessToken,
    refreshToken: res.data.refreshToken,
  };
}

return null;
}
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token as any).accessToken = (user as any).accessToken;
        (token as any).user = user;
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).accessToken = (token as any).accessToken;
      (session as any).user = (token as any).user ?? session.user;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});
