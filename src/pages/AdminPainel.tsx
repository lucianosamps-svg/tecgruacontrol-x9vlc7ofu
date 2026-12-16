import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  LogOut,
  User,
  LayoutDashboard,
  Users,
  Settings,
  ClipboardList,
  Loader2,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { obterDefinicaoPerfil } from '@/data/perfisPermissoesData'

/**
 * Painel mínimo da área administrativa (/admin).
 * Serve como prova de acesso após o login de admin: mostra quem está logado,
 * o papel confirmado e links para o que já existe no app. Nenhuma
 * funcionalidade nova é inventada aqui.
 */
export default function AdminPainel() {
  const navigate = useNavigate()
  const { signOut, profile, perfilReal } = useAuth()
  const [saindo, setSaindo] = useState(false)

  useEffect(() => {
    document.title = 'Admin · TecGrua Control'
    return () => {
      document.title = 'TecGrua Control'
    }
  }, [])

  const handleLogout = async () => {
    setSaindo(true)
    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      console.error('[admin-painel] Falha ao encerrar sessão:', err)
      setSaindo(false)
    }
  }

  const nomeExibicao = profile?.nome || 'Administrador'
  const definicao = obterDefinicaoPerfil(perfilReal || 'admin')

  const atalhos = [
    {
      label: 'Dashboard do app',
      description: 'Painel principal com visão geral de equipamentos e atendimentos.',
      icon: LayoutDashboard,
      to: '/',
    },
    {
      label: 'Usuários',
      description: 'Gestão de contas, convites e papéis dos usuários.',
      icon: Users,
      to: '/usuarios',
    },
    {
      label: 'Cadastros centrais',
      description: 'Clientes, construtoras, fabricantes e obras.',
      icon: ClipboardList,
      to: '/central-cadastros',
    },
    {
      label: 'Configurações',
      description: 'Preferências e parâmetros do sistema.',
      icon: Settings,
      to: '/configuracoes',
    },
  ]

  return (
    <div className="min-h-dvh bg-slate-50 flex flex-col">
      {/* Topbar */}
      <header className="bg-[#0E1B3B] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF9742] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black tracking-tight truncate">
                TecGrua Control <span className="text-white/60 font-semibold">· Admin</span>
              </p>
              <p className="text-[10px] text-white/60 leading-tight">
                Área administrativa interna
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={saindo}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold transition-colors disabled:opacity-60"
          >
            {saindo ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{saindo ? 'Saindo...' : 'Sair'}</span>
          </button>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Cartão do admin logado */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#142857] flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-[#FF9742]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF9742]">
                Administração TecGrua
              </p>
              <h1 className="text-xl font-black text-[#0E1B3B] tracking-tight truncate">
                Bem-vindo(a), {nomeExibicao}
              </h1>
              <p className="text-xs text-slate-500 mt-1 truncate">
                {profile?.email || 'sem e-mail'} · papel confirmado:{' '}
                <span className="font-semibold text-slate-700">{definicao.nome}</span>
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Sessão admin ativa
            </span>
          </div>
        </section>

        {/* Atalhos para o que já existe */}
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
            Atalhos do sistema
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {atalhos.map(({ label, description, icon: Icon, to }) => (
              <button
                key={to}
                type="button"
                onClick={() => navigate(to)}
                className="text-left bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 hover:border-[#142857]/40 hover:shadow-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142857] group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-[#142857] flex items-center justify-center mb-3 transition-colors">
                  <Icon
                    className="w-[18px] h-[18px] text-[#142857] group-hover:text-[#FF9742] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm font-bold text-slate-900">{label}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{description}</p>
              </button>
            ))}
          </div>
        </section>

        <p className="text-center text-[11px] text-slate-400 pt-4">
          Área administrativa do TecGrua Control · acesso monitorado
        </p>
      </main>
    </div>
  )
}
