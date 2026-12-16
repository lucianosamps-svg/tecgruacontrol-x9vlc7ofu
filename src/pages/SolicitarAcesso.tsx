import { ArrowLeft, ArrowRight, Lock, Mail, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ModalSolicitarAcesso } from '@/components/ModalSolicitarAcesso'
import { useState } from 'react'

/**
 * Tela pública /solicitar-acesso: wizard nativo de solicitação de acesso /
 * orçamento. Reaproveita o modal já usado na tela de login, mas aberto por
 * padrão — quem chega por link direto (login, QR, campanha) cai direto no
 * formulário em vez de NotFound.
 */
export default function SolicitarAcesso() {
  const [modalAberto, setModalAberto] = useState(true)

  return (
    <div className="min-h-dvh bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col items-center justify-center p-4 font-sans antialiased selection:bg-[#FF9742]/30">
      {/* Fundo decorativo */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1D3A7E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF9742]/15 blur-3xl" />
      </div>

      <main className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden w-full">
          <div className="bg-[#0E1B3B] text-white p-6 text-center border-b-2 border-[#EA7A1E]">
            <div className="w-14 h-14 rounded-2xl bg-[#EA7A1E] flex items-center justify-center shadow-lg mx-auto mb-3">
              <Mail className="w-8 h-8 text-white" aria-hidden="true" />
            </div>
            <h1 className="text-lg font-black tracking-tight">Solicitar Acesso ao App</h1>
            <p className="text-[11px] text-white/70 mt-0.5">
              tecgruas control · Apoio à rastreabilidade técnica NR-18 e NR-35
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-600 space-y-1.5 leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold text-[#0E1B3B]">
                <ShieldAlert className="w-4 h-4 text-[#EA7A1E] shrink-0" />
                <span>Cadastro centralizado pela tecgruas</span>
              </div>
              <p className="text-[11px]">
                A construtora não realiza auto-cadastro. Preencha o formulário e seu pedido entra na
                fila de aprovação interna — o retorno e as credenciais oficiais são fornecidos pelo{' '}
                <strong>Plantão tecgruas</strong> via e-mail ou WhatsApp após a validação.
              </p>
            </div>

            <Button
              type="button"
              onClick={() => setModalAberto(true)}
              className="w-full h-12 bg-[#FF9742] hover:bg-[#E68231] text-white font-bold text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>Abrir formulário de solicitação</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 text-[11px] text-slate-600 flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#0E1B3B] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Seus dados são usados apenas para validar o acesso e não são compartilhados com
                terceiros.
              </span>
            </div>

            <div className="text-center pt-1">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#142857] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Voltar para a tela de login</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <ModalSolicitarAcesso open={modalAberto} onOpenChange={setModalAberto} />
    </div>
  )
}
