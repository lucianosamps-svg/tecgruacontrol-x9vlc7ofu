import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Loader2,
  Lock,
  Presentation,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

/**
 * Tela pública /apresentacao-comercial: visão geral do tecgruas control para
 * apresentar o app a clientes e parceiros (link compartilhado por link direto,
 * sem login obrigatório).
 */
export default function ApresentacaoComercial() {
  const navigate = useNavigate()
  const { session, loading } = useAuth()

  // Bloco de loading enxuto: use-auth ainda validando a sessão inicial.
  if (loading) {
    return (
      <div className="min-h-dvh bg-[#0B162F] flex items-center justify-center p-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#FF9742]" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col items-center justify-center p-4 font-sans antialiased selection:bg-[#FF9742]/30">
      {/* Fundo decorativo */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1D3A7E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF9742]/15 blur-3xl" />
      </div>

      <main className="relative z-10 w-full max-w-2xl">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden w-full">
          {/* Cabeçalho com a marca */}
          <div className="bg-[#0E1B3B] text-white p-6 text-center relative overflow-hidden border-b border-white/10">
            <div
              className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FF9742] flex items-center justify-center shadow-lg shadow-[#FF9742]/30 mb-3">
                <Presentation className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
              <h1 className="text-lg font-black tracking-tight">TecGrua Control</h1>
              <p className="text-[11px] text-white/70 mt-0.5">
                Gestão de Frota, Gruas e Elevadores de Cremalheira
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-xs">
            <div className="space-y-2 text-center">
              <h2 className="text-base font-bold text-slate-900">
                Rastreabilidade técnica de ponta a ponta
              </h2>
              <p className="text-slate-600 leading-relaxed">
                O tecgruas control organiza ficha técnica, histórico e checklist de cada equipamento
                — com apoio à rastreabilidade conforme NR-18 e NR-35. Feito para construtoras,
                locadoras e equipes técnicas que precisam de controle de verdade em campo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[#0E1B3B]">
                  <Building2 className="w-4 h-4 text-[#FF9742] shrink-0" aria-hidden="true" />
                  <span>Para construtoras</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Portal com equipamentos, obras, atendimentos e solicitações — tudo em um só lugar,
                  com marca própria no plano licenciado.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[#0E1B3B]">
                  <ShieldCheck className="w-4 h-4 text-[#FF9742] shrink-0" aria-hidden="true" />
                  <span>Para equipes técnicas</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Checklist NR-18/NR-35, registro offline em campo e relatório técnico por
                  responsável habilitado, sem planilha paralela.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 flex items-start gap-2">
              <CheckCircle2
                className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Funciona mesmo sem internet: os registros em campo entram numa fila offline e
                sincronizam quando a conexão volta.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              {session ? (
                <Button
                  type="button"
                  onClick={() => navigate('/')}
                  className="w-full sm:w-auto h-11 bg-[#142857] hover:bg-[#112146] text-white font-bold text-xs rounded-xl shadow-md px-5"
                >
                  <span>Ir para o app</span>
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="w-full sm:w-auto h-11 bg-[#142857] hover:bg-[#112146] text-white font-bold text-xs rounded-xl shadow-md px-5"
                >
                  <span>Entrar no app</span>
                </Button>
              )}
              <Button
                type="button"
                onClick={() => navigate('/solicitar-acesso')}
                className="w-full sm:w-auto h-11 bg-[#FF9742] hover:bg-[#E68231] text-white font-bold text-xs rounded-xl shadow-md px-5"
              >
                <span>Solicitar orçamento</span>
              </Button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 text-[11px] text-slate-600 flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#0E1B3B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Conteúdo institucional do tecgruas control. O acesso operacional é liberado pela
                administração após validação cadastral.
              </span>
            </div>
          </div>
        </div>
      </main>

      <p className="relative z-10 text-center text-[11px] text-white/50 mt-4 flex items-center gap-1.5">
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/login" className="hover:underline">
          Voltar para o login
        </Link>
        <span aria-hidden="true">·</span>
        <span>© {new Date().getFullYear()} TecGrua Control</span>
      </p>
    </div>
  )
}
