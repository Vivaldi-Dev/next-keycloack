import NextAuth from "next-auth"
import KeycloakProvider from "next-auth/providers/keycloak"

const handler = NextAuth({
  providers: [
    KeycloakProvider({
      clientId: process.env.AUTH_KEYCLOAK_ID!,
      clientSecret: process.env.AUTH_KEYCLOAK_SECRET!,
      issuer: process.env.AUTH_KEYCLOAK_ISSUER!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  debug: true,
  
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token
        token.idToken = account.id_token
        token.refreshToken = account.refresh_token
        token.expiresAt = account.expires_at
        
        if (profile) {
          token.roles = profile.realm_access?.roles || []
          token.username = profile.preferred_username
          token.groups = profile.groups || []
        }
      }
      return token
    },
    
    async session({ session, token }) {
      session.accessToken = token.accessToken as string
      session.idToken = token.idToken as string
      session.refreshToken = token.refreshToken as string
      session.expiresAt = token.expiresAt as number
      
      if (token.roles) {
        session.user.roles = token.roles as string[]
      }
      if (token.username) {
        session.user.username = token.username as string
      }
      if (token.groups) {
        session.user.groups = token.groups as string[]
      }
      
      return session
    }
  },
  

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24, 
  },
})

export { handler as GET, handler as POST }