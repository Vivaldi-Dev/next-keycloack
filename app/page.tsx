'use client'

import { useSession,signIn } from "next-auth/react"
import { useState } from "react"

export default function Home() {
  const { data: session, status } = useSession()
  const [showTokens, setShowTokens] = useState(false)

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-xl text-gray-700 font-medium">Carregando suas informações...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Acesso Restrito</h2>
            <p className="text-gray-600 mb-6">Você precisa estar logado para acessar esta página</p>
            <button 
              onClick={() => signIn("keycloak")}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Fazer Login
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-3xl font-bold text-white">
              {session.user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bem-vindo, <span className="text-blue-600">{session.user?.name}</span>!
          </h1>
          <p className="text-lg text-gray-600">Informações completas da sessão Keycloak</p>
        </div>

        {/* Grid Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          
          {/* Informações do Usuário */}
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Informações do Usuário
            </h2>
            <div className="space-y-4">
              <InfoRow label="Nome Completo" value={session.user?.name} />
              <InfoRow label="Email" value={session.user?.email} />
              <InfoRow label="Username" value={session.user?.username || 'Não disponível'} />
              
              {session.user?.roles && session.user.roles.length > 0 && (
                <InfoRow 
                  label="Roles" 
                  value={
                    <div className="flex flex-wrap gap-2">
                      {session.user.roles.map((role, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {role}
                        </span>
                      ))}
                    </div>
                  }
                />
              )}
              
              {session.user?.groups && session.user.groups.length > 0 && (
                <InfoRow 
                  label="Grupos" 
                  value={
                    <div className="flex flex-wrap gap-2">
                      {session.user.groups.map((group, index) => (
                        <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          {group}
                        </span>
                      ))}
                    </div>
                  }
                />
              )}
            </div>
          </div>

          {/* Informações da Sessão */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              Informações da Sessão
            </h2>
            <div className="space-y-4">
              <InfoRow 
                label="Expira em" 
                value={session.expiresAt ? new Date(session.expiresAt * 1000).toLocaleString('pt-BR') : "N/A"} 
              />
              <InfoRow label="Provider" value="Keycloak" />
              <InfoRow 
                label="Status" 
                value={
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Sessão Ativa
                  </span>
                } 
              />
            </div>
          </div>
        </div>

        {/* Tokens Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <svg className="w-5 h-5 text-purple-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Tokens de Autenticação
            </h2>
            <button
              onClick={() => setShowTokens(!showTokens)}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              {showTokens ? 'Ocultar Tokens' : 'Mostrar Tokens'}
            </button>
          </div>

          <div className="space-y-6">
            <TokenCard 
              label="Access Token" 
              token={session.accessToken} 
              visible={showTokens}
            />
            <TokenCard 
              label="ID Token" 
              token={session.idToken} 
              visible={showTokens}
            />
            <TokenCard 
              label="Refresh Token" 
              token={session.refreshToken} 
              visible={showTokens}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente auxiliar para informações
function InfoRow({ label, value }: { label: string; value: any }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
      <span className="text-sm font-medium text-gray-500 mb-1 sm:mb-0">{label}</span>
      <span className="text-sm font-semibold text-gray-900 text-right">{value}</span>
    </div>
  )
}

// Componente para cards de token
function TokenCard({ label, token, visible }: { label: string; token?: string; visible: boolean }) {
  if (!token) return null

  const copyToClipboard = () => {
    navigator.clipboard.writeText(token)
    alert(`${label} copiado para a área de transferência!`)
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium text-gray-700">{label}</span>
        <button
          onClick={copyToClipboard}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copiar
        </button>
      </div>
      <div className="bg-gray-50 rounded p-3 font-mono text-sm max-h-32 overflow-y-auto">
        {visible ? (
          <div className="break-all">{token}</div>
        ) : (
          <div className="text-gray-400 text-center">••••••••••••••••••••••••••••••••</div>
        )}
      </div>
      <div className="text-xs text-gray-500 mt-2">
        Tamanho: {token.length} caracteres
      </div>
    </div>
  )
}

