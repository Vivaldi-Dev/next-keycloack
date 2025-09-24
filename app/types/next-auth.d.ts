import NextAuth from "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    accessToken?: string
    idToken?: string
    refreshToken?: string
    expiresAt?: number
    user: {
      /** The user's postal address. */
      name?: string | null
      email?: string | null
      image?: string | null
      username?: string
      roles?: string[]
      groups?: string[]
    }
  }

  interface User {
    username?: string
    roles?: string[]
    groups?: string[]
  }
}

declare module "next-auth/jwt" {
  /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
  interface JWT {
    accessToken?: string
    idToken?: string
    refreshToken?: string
    expiresAt?: number
    roles?: string[]
    username?: string
    groups?: string[]
  }
}