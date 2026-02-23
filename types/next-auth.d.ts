import { UserResponse } from '@/interfaces';
import NextAuth, { DefaultSession, User as NextAuthUser } from 'next-auth';

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: UserResponse;
    token: string;
  }
  interface User extends NextAuthUser {
    user: UserResponse;
    token: string;
  }
}

import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
  interface JWT {
    user: UserResponse;
    token: string;
  }
}