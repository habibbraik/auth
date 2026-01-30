import bcrypt from "bcryptjs"
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginSchema } from "./schemas";
import { getUserByEmail } from "./data/user";
import Github from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import Instagram from "next-auth/providers/instagram";
import "next-auth";

declare module "next-auth" {
  interface NextAuthConfig {
    allowDangerousEmailAccountLinking?: boolean;
  }
}

export default {
     providers: [
    Google({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Github({
        clientId: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    Facebook({
        clientId: process.env.FACEBOOK_CLIENT_ID,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    }),
    Instagram({
        clientId: process.env.AUTH_INSTAGRAM_ID,
        clientSecret: process.env.AUTH_INSTAGRAM_SECRET,
      }),
    Credentials({
        async authorize(credentials) {
            const validateFields = LoginSchema.safeParse(credentials);

            if(validateFields.success) {
                const { email, password } = validateFields.data;
                const user = await getUserByEmail(email);
                if(!user || !user.password) return null;

                const passwordsMatch = await bcrypt.compare(password,user.password)

                if(passwordsMatch) return user
            }
            return null;
        }
    })
],allowDangerousEmailAccountLinking: true, } satisfies NextAuthConfig



        // // authorization: {
        // //     params: {
        // //         url: "https://api.instagram.com/oauth/authorize",
        // //       scope: "instagram_business_basic,instagram_business_content_publish,instagram_business_manage_messages,instagram_business_manage_comments",
        // //     },
        // //   },
        // authorization: "https://api.instagram.com/oauth/authorize?scope=instagram_business_basic,instagram_business_content_publish,instagram_business_manage_messages,instagram_business_manage_comments"