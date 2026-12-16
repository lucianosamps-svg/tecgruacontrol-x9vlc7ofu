import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ShieldAlert, ShieldCheck, Eye, EyeOff, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

/**
 * Bloqueio exibido quando alguém com sessão ativa (mas papel que NÃO é
 * administrador) tenta entrar na área admin. O usuário permanece autenticado
 * no app comum — apenas não entra na área administrativa.
 */
export function AdminAcessoNegado() {
  return (
    <div className="min-h-dvh bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-6 sm:p-8 text-center space-y-5">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            Acesso não autorizado
          </span>
          <h1 className="text-xl font-black text-[#0E1B3B] tracking-tight">
            Área exclusiva da administração TecGrua
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Sua conta está autenticada, mas não possui papel de administrador. Este espaço é
            reservado à equipe de administração do TecGrua Control.
          </p>
        </div>

        <Link
          to="/"
          className="w-full h-11 bg-[#1D3A7C] hover:bg-[#162C5F] text-white font-bold text-xs shadow-md rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#F48224]" />
          <span>Voltar ao app</span>
        </Link>
      </div>
    </div>
  )
}

/**
 * Tela de login da área administrativa (/admin/login).
 * Usa a MESMA conta do app (signIn do use-auth) — não cria uma base de contas
 * à parte. O papel de administrador é validado depois pelo guard de rota
 * (AdminAreaRoute em App.tsx), que bloqueia qualquer perfil que não seja admin.
 */
export default function AdminLogin() {
  const navigate = useNavigate()
  const { signIn, session, loading: authLoading, perfilReal, profile } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Já logado COM papel de admin: entra direto no painel.
  if (!authLoading && session && perfilReal === 'admin') {
    return <Navigate to="/admin" replace />
  }

  // Já logado sem ser admin: bloqueio imediato, sem revelar o formulário.
  if (!authLoading && session && profile && perfilReal !== 'admin') {
    return <AdminAcessoNegado />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    if (!email.trim() || !password) {
      setErrorMessage('Informe seu e-mail e sua senha.')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await signIn(email.trim(), password)
      if (error) {
        const msg = String(error.message || '')
        if (msg.includes('Invalid login credentials') || msg.includes('invalid_grant')) {
          setErrorMessage('E-mail ou senha incorretos. Verifique suas credenciais.')
        } else if (msg.includes('Email not confirmed')) {
          setErrorMessage('E-mail ainda não confirmado. Verifique sua caixa de entrada.')
        } else {
          setErrorMessage(msg || 'Erro ao realizar login.')
        }
        return
      }
      // O guard da rota /admin (AdminAreaRoute) valida o papel e mostra o
      // bloqueio se o usuário autenticado não for administrador.
      navigate('/admin', { replace: true })
    } catch (err) {
      console.error('[admin-login] Erro inesperado:', err)
      setErrorMessage('Ocorreu um erro inesperado ao conectar ao servidor.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-dvh bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col items-center justify-center p-4 font-sans antialiased selection:bg-[#FF9742]/30">
      {/* Fundo decorativo */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1D3A7E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF9742]/15 blur-3xl" />
      </div>

      <main className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden w-full">
          {/* Cabeçalho com a marca */}
          <div className="bg-[#0E1B3B] text-white p-6 text-center relative overflow-hidden border-b border-white/10">
            <div
              className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FF9742] flex items-center justify-center shadow-lg shadow-[#FF9742]/30 mb-3">
                <ShieldCheck className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <h1 className="text-lg font-black tracking-tight">TecGrua Control</h1>
              <p className="text-[11px] text-white/70 mt-0.5">
                Área Administrativa — acesso restrito
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">Login administrativo</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Use a mesma conta do app — somente contas com papel de administrador entram.
              </p>
            </div>

            {errorMessage && (
              <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-medium leading-relaxed">{errorMessage}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-login-email"
                  className="text-xs font-semibold text-slate-700 block"
                >
                  E-mail de acesso *
                </label>
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@tecgrua.com.br"
                  autoComplete="email"
                  className="mt-1 w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#142857] focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-senha"
                  className="text-xs font-semibold text-slate-700 block"
                >
                  Senha *
                </label>
                <div className="relative mt-1">
                  <input
                    id="admin-login-senha"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 pl-3 pr-10 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#142857] focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitting || authLoading}
                className="w-full h-12 bg-[#142857] hover:bg-[#112146] text-white font-bold text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Entrando...</span>
                  </span>
                ) : (
                  <>
                    <span>Entrar na área administrativa</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <Link
                to="/login"
                className="text-[11px] font-semibold text-slate-500 hover:text-[#142857] transition-colors"
              >
                &larr; Ir para o login comum do app
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-white/50 mt-4">
          © {new Date().getFullYear()} TecGrua Control — Gestão de Frota, Gruas e Elevadores de
          Cremalheira
        </p>
      </main>
    </div>
  )
}
