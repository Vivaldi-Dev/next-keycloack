'use client'

import { signIn, signOut, useSession } from "next-auth/react"
import Image from "next/image"

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-white text-xl font-bold">Minha App</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {session ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  {session.user?.image && (
                    <Image 
                      src={session.user.image} 
                      alt="Avatar" 
                      className="h-8 w-8 rounded-full border-2 border-white"
                    />
                  )}
                  <span className="text-white font-medium">
                    Olá, {session.user?.name || session.user?.email}
                  </span>
                </div>
                <button 
                  onClick={() => signOut()}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium border border-white/30 hover:border-white/50"
                >
                  Sair
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn("keycloak")}
                className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-2 rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}