import React, { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  ArrowRight,
  Wifi,
  WifiOff,
  UserPlus,
  BookOpen,
  HelpCircle,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Building2,
  HardHat,
  TrendingUp,
  FileText,
  Lock,
  Layers,
  Sparkles,
  Info,
  Calendar,
  CheckCircle2,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { useOnboarding } from '@/context/OnboardingContext'
import { carregarBrandPorCliente, type BrandPortal } from '@/services/whitelabelService'
import { formatarPapelParaConvite, ModalConviteUsuario } from '@/components/ModalConviteUsuario'
import {
  ModalTutorialOrcamento,
  CHAVE_STORAGE_TUTORIAL_ORCAMENTO,
} from '@/components/ModalTutorialOrcamento'
import { APP_PUBLIC_URL } from '@/components/CompartilharAppCard'
import { DisclaimerConformidade } from '@/components/DisclaimerConformidade'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Calculator } from 'lucide-react'
import { toast } from 'sonner'
const logoAltGruasControl =
  'data:image/png;base64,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'
import { APP_VERSION } from '@/config/version'
import { ROTA_ORCAMENTO_INTERNA } from '@/config/links'

const STORAGE_KEY_PREFIX = 'altgruas_ignorar_capa_v1_'

export function devePularCapa(userId?: string): boolean {
  if (typeof window === 'undefined') return false
  // Forçar exibição via query param ?verCapa=true
  const params = new URLSearchParams(window.location.search)
  if (params.get('capa') === '1' || params.get('verCapa') === 'true') return false
  if (!userId) return false
  return localStorage.getItem(`${STORAGE_KEY_PREFIX}${userId}`) === 'true'
}

export function marcarPularCapa(userId: string, pular: boolean) {
  if (typeof window === 'undefined' || !userId) return
  if (pular) {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${userId}`, 'true')
  } else {
    localStorage.removeItem(`${STORAGE_KEY_PREFIX}${userId}`)
  }
}

interface CapaBoasVindasProps {
  onContinuar: () => void
}

export function CapaBoasVindas({ onContinuar }: CapaBoasVindasProps) {
  const navigate = useNavigate()
  const {
    profile,
    user,
    perfilEfetivoId,
    isConstrutora,
    isAdmin,
    isGestor,
    isLadoCliente,
    canSolicitarCotacao,
    canManageUsers,
  } = useAuth()
  const { abrirTutorial } = useOnboarding()

  // Brand Whitelabel do Cliente/Licenciado
  const [brandLicenciado, setBrandLicenciado] = useState<BrandPortal | null>(null)

  useEffect(() => {
    let ativo = true
    if (profile?.clienteId) {
      carregarBrandPorCliente(profile.clienteId).then((b) => {
        if (ativo && b && b.nome) {
          setBrandLicenciado(b)
        }
      })
    }
    return () => {
      ativo = false
    }
  }, [profile?.clienteId])

  // Conectividade
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  )

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Checkbox não mostrar novamente
  const [naoMostrarNovamente, setNaoMostrarNovamente] = useState<boolean>(() => {
    if (user?.id) {
      return localStorage.getItem(`${STORAGE_KEY_PREFIX}${user.id}`) === 'true'
    }
    return false
  })

  // Modal Convite e Tutorial de Orçamento
  const [modalConviteAberto, setModalConviteAberto] = useState(false)
  const [modalOrcamentoTutorialAberto, setModalOrcamentoTutorialAberto] = useState(() => {
    try {
      const jaViu = localStorage.getItem(CHAVE_STORAGE_TUTORIAL_ORCAMENTO)
      return jaViu !== 'true'
    } catch {
      return false
    }
  })
  const [copiadoLink, setCopiadoLink] = useState(false)

  // Data atual por extenso em português
  const dataExtenso = useMemo(() => {
    const hoje = new Date()
    const str = hoje.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    return str.charAt(0).toUpperCase() + str.slice(1)
  }, [])

  // Nome e perfil formatado
  const nomeUsuario = profile?.nome || user?.email?.split('@')[0] || 'Usuário'
  const papelFormatado = formatarPapelParaConvite(profile?.papel || perfilEfetivoId)
  const vinculoEmpresa = profile?.construtoraNome || profile?.clienteNome

  // Ação continuar
  const handleAvancar = () => {
    if (user?.id) {
      marcarPularCapa(user.id, naoMostrarNovamente)
    }
    onContinuar()
  }

  // Ação direta ao Orçamento:
  // Redireciona sempre para o wizard nativo definitivo (/solicitar-acesso)
  const handleIrParaOrcamento = () => {
    if (user?.id) {
      marcarPularCapa(user.id, naoMostrarNovamente)
    }
    navigate(ROTA_ORCAMENTO_INTERNA)
  }

  // Ação compartilhar link
  const handleCompartilhar = async () => {
    const dados = {
      title: 'AltGruas Control',
      text: 'AltGruas Control — Gestão de frotas de gruas e elevadores de cremalheira (NR-18/NR-35):',
      url: APP_PUBLIC_URL,
    }
    if (navigator?.share) {
      try {
        await navigator.share(dados)
        toast.success('Compartilhamento aberto com sucesso!')
        return
      } catch (err: any) {
        if (err?.name === 'AbortError') return
      }
    }
    // Fallback cópia
    try {
      await navigator.clipboard.writeText(APP_PUBLIC_URL)
      setCopiadoLink(true)
      toast.success('Link copiado para a área de transferência!')
      setTimeout(() => setCopiadoLink(false), 2500)
    } catch {
      toast.error('Não foi possível copiar o link.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E1B3B] via-[#162C5F] to-[#0A1329] text-white flex flex-col justify-between selection:bg-[#F48224]/30">
      {/* Topo / Barra de Identidade */}
      <header className="border-b border-white/10 bg-[#0A1329]/60 backdrop-blur-md px-4 sm:px-8 py-3.5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Logo e Nome (ou Marca do Licenciado Whitelabel) */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl bg-white/10 p-1.5 border border-white/20 flex items-center justify-center shrink-0 shadow-md"
              style={brandLicenciado?.cor ? { borderColor: brandLicenciado.cor } : undefined}
            >
              {brandLicenciado?.logoUrl ? (
                <img
                  src={brandLicenciado.logoUrl}
                  alt={brandLicenciado.nome}
                  className="w-full h-full object-contain rounded-lg select-none bg-white/90 p-0.5"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
                />
              ) : (
                <img
                  src={logoAltGruasControl}
                  alt="AltGruas Control"
                  className="w-full h-full object-contain rounded-lg select-none"
                />
              )}
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-lg text-white leading-none tracking-tight truncate max-w-[200px] sm:max-w-xs">
                  {brandLicenciado?.nome || 'ALTGRUAS'}
                </span>
                {!brandLicenciado?.nome && (
                  <span className="text-[10px] uppercase tracking-wider text-[#F48224] font-bold">
                    CONTROL
                  </span>
                )}
                {brandLicenciado?.nome && (
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.2 rounded bg-white/20 text-white font-bold">
                    WHITELABEL
                  </span>
                )}
              </div>
              <p className="text-[11px] text-white/70">
                {brandLicenciado?.nome
                  ? 'Gestão de Frotas, Gruas e Cremalheiras'
                  : 'Gruas & Elevadores de Cremalheira'}
              </p>
            </div>
          </div>

          {/* Status Online / Offline + Data + Ações Principais do Topo */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {isOnline ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Online</span>
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Modo Offline</span>
              </span>
            )}

            <Button
              onClick={handleAvancar}
              className="bg-[#F48224] hover:bg-[#E07116] text-white font-bold text-xs h-9 px-3.5 sm:px-4 rounded-xl shadow-lg gap-1.5 shrink-0"
            >
              <span>Entrar no Painel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Corpo Central */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Banner de Boas-vindas Personalizado */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-80 h-80 bg-[#F48224]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#F48224]" />
                {dataExtenso}
              </span>
              <span className="text-white/40">•</span>
              <span className="font-mono text-white/60">v{APP_VERSION}</span>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Olá, {nomeUsuario}! 👋
              </h1>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge className="bg-[#F48224] text-white hover:bg-[#F48224] border-none font-bold text-xs px-3 py-0.5 uppercase tracking-wide">
                  {papelFormatado}
                </Badge>
                {vinculoEmpresa && (
                  <span className="text-xs sm:text-sm text-white/80 font-medium">
                    vinculado a <strong className="text-white">{vinculoEmpresa}</strong>
                  </span>
                )}
              </div>
            </div>

            {/* Apresentação Comercial Curta + Regra NeRo */}
            <p className="text-sm sm:text-base text-white/80 max-w-3xl leading-relaxed pt-2">
              Bem-vindo ao <strong>{brandLicenciado?.nome || 'AltGruas Control'}</strong>,
              plataforma digital para gestão técnica, manutenção preventiva e{' '}
              <em>apoio à rastreabilidade e organização de controles conforme NR-18 e NR-35</em>{' '}
              para gruas e elevadores de cremalheira.
            </p>

            {/* Destaque Comercial consultivo (visível estritamente para gestor/admin ou gestor cliente com canSolicitarCotacao) */}
            {canSolicitarCotacao && (
              <div className="mt-3 p-3.5 rounded-2xl bg-white/10 border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F48224] text-white flex items-center justify-center font-bold shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-white/90">
                    {isAdmin
                      ? 'Administração AltGruas: apresentação comercial e governança de contratos.'
                      : 'Precisa de novo equipamento, montagem ou ascensão? Solicite cotação diretamente com o Plantão AltGruas.'}
                  </span>
                </div>
                {isAdmin ? (
                  <Link
                    to="/apresentacao-comercial"
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-[11px] transition-colors"
                  >
                    Ver Apresentação Comercial &rarr;
                  </Link>
                ) : (
                  <Link
                    to="/portal/solicitacoes?tipo=orcamento"
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-[#F48224] hover:bg-[#E07116] text-white font-bold text-[11px] transition-colors"
                  >
                    Solicitar Cotação &rarr;
                  </Link>
                )}
              </div>
            )}

            {/* Botão de prosseguir com destaque + Tecla de acesso ao Orçamento na mesma linha */}
            <div className="pt-4 flex flex-col lg:flex-row lg:items-center gap-4 justify-between border-t border-white/10">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pular-capa"
                  checked={naoMostrarNovamente}
                  onCheckedChange={(checked) => setNaoMostrarNovamente(Boolean(checked))}
                  className="border-white/40 data-[state=checked]:bg-[#F48224] data-[state=checked]:border-[#F48224]"
                />
                <Label
                  htmlFor="pular-capa"
                  className="text-xs text-white/80 cursor-pointer font-medium select-none"
                >
                  Não mostrar esta capa novamente ao abrir o app (você pode revê-la a qualquer
                  momento pelo menu)
                </Label>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                {/* Botão Solicitar Orçamento com destaque laranja fixo e visível sempre ao lado de Entrar no Sistema */}
                <Button
                  type="button"
                  onClick={handleIrParaOrcamento}
                  size="lg"
                  className="bg-[#F48224] hover:bg-[#E07116] text-white font-black text-sm h-11 px-6 rounded-2xl shadow-xl gap-2 transition-transform active:scale-95 border-2 border-[#F48224] shrink-0"
                >
                  <Calculator className="w-4 h-4 text-white" />
                  <span>Solicitar Orçamento</span>
                </Button>

                <Button
                  onClick={handleAvancar}
                  size="lg"
                  variant="outline"
                  className="bg-white/15 hover:bg-white/25 text-white border-2 border-white/30 font-extrabold text-sm h-11 px-7 rounded-2xl shadow-xl gap-2 transition-transform active:scale-95 shrink-0"
                >
                  <span>Entrar no Sistema</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Affordance de rolagem da capa: indica que há atalhos, indicadores e termos abaixo */}
            <div className="pt-2 flex justify-center">
              <a
                href="#secao-atalhos-capa"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/60 hover:text-[#F48224] transition-colors py-1 px-3 rounded-full hover:bg-white/5"
              >
                <span>Mais recursos e indicadores abaixo</span>
                <ArrowRight className="w-3 h-3 rotate-90 text-[#F48224] animate-bounce" />
              </a>
            </div>
          </div>
        </section>

        <div id="secao-atalhos-capa" className="scroll-mt-20" />

        {/* Grade de Ações Rápidas: Convite, Tutorial, FAQ, Compartilhar */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card Convite: apenas admin e representantes legais autorizados a gerenciar acessos */}
          {canManageUsers ? (
            <div
              onClick={() => setModalConviteAberto(true)}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F48224]/20 text-[#F48224] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <UserPlus className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                  Acesso
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-[#F48224] transition-colors">
                  Convidar / Gerar Convite
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Gere mensagem personalizada com instruções de primeiro acesso e link oficial.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F48224] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Abrir convite &rarr;
              </span>
            </div>
          ) : (
            <Link
              to={isLadoCliente ? '/portal/solicitacoes' : '/solicitacoes'}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F48224]/20 text-[#F48224] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <HardHat className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                  Atendimento
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-white group-hover:text-[#F48224] transition-colors">
                  Solicitações & Chamados
                </h3>
                <p className="text-xs text-white/70 mt-1">
                  Acompanhe ordens de serviço, manutenções preventivas e corretivas em tempo real.
                </p>
              </div>
              <span className="text-xs font-bold text-[#F48224] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Ver chamados &rarr;
              </span>
            </Link>
          )}

          {/* Card Tutorial */}
          <div
            onClick={() => abrirTutorial()}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                Onboarding
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-blue-300 transition-colors">
                Tutorial do Seu Perfil
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Apresentação passo a passo das rotinas e permissões do perfil {papelFormatado}.
              </p>
            </div>
            <span className="text-xs font-bold text-blue-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Iniciar tutorial &rarr;
            </span>
          </div>

          {/* Card FAQ */}
          <Link
            to="/ajuda-faq"
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <HelpCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                Suporte
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-purple-300 transition-colors">
                Ajuda & FAQ
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Dúvidas frequentes sobre rotinas de campo, manutenções, chamados e relatórios.
              </p>
            </div>
            <span className="text-xs font-bold text-purple-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Ver perguntas frequentes &rarr;
            </span>
          </Link>

          {/* Card Compartilhar */}
          <div
            onClick={handleCompartilhar}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F48224] hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Share2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                {copiadoLink ? 'Copiado!' : 'Compartilhar'}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                Compartilhar App
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Copie ou envie o link oficial (app.altgruas.com.br) para sua equipe técnica.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              {copiadoLink ? 'Link copiado!' : 'Compartilhar link &rarr;'}
            </span>
          </div>
        </section>

        {/* Bloco "Indicadores da Construção Civil" (Ilustrativo / Referencial do Setor) */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#F48224]" />
              <h2 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Indicadores de Referência — Construção Civil & Elevação de Cargas
              </h2>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] text-white/70 border-white/20 self-start sm:self-auto"
            >
              Informativo · Parâmetros Técnicos do Setor
            </Badge>
          </div>
          <p className="text-xs text-white/70 max-w-3xl">
            Dados de referência e boas práticas consolidadas da indústria da construção civil para
            gestão de içamento e segurança do trabalho:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Disponibilidade Mecânica Alvo
              </span>
              <div className="text-2xl font-black text-[#F48224]">≥ 95%</div>
              <p className="text-[11px] text-white/60">
                Padrão recomendado para gruas fixas e ascensionais em ciclo contínuo de obra.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Plano de Carga & NR-18
              </span>
              <div className="text-2xl font-black text-emerald-400">100%</div>
              <p className="text-[11px] text-white/60">
                Obrigatoriedade de inspeção diária pré-operacional antes do primeiro içamento da
                jornada.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block">
                Prevenção & Horímetro
              </span>
              <div className="text-2xl font-black text-blue-300">250h / 3 meses</div>
              <p className="text-[11px] text-white/60">
                Intervalo típico para preventivas sistemáticas de lubrificação, freios e cabos.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer NeRo */}
        <div className="rounded-2xl bg-black/20 border border-white/10 p-4 text-xs text-white/70 space-y-1">
          <p className="font-semibold text-white flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#F48224]" />
            Apoio à Rastreabilidade e Organização de Controles (NR-18 / NR-35)
          </p>
          <p className="leading-relaxed text-[11px]">
            O AltGruas Control é um instrumento de apoio à organização de dados técnicos, registros
            de intervenções e histórico operacional. A plataforma não emite aprovação automática de
            operações nem substitui a responsabilidade técnica, laudo, ART ou inspeção de
            profissional legalmente habilitado.
          </p>
        </div>
      </main>

      {/* Rodapé da Capa: Links Institucionais (Privacidade, Termos, LGPD, Direitos Autorais) */}
      <footer className="border-t border-white/10 bg-[#080F21]/80 px-4 sm:px-8 py-5 mt-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="text-center md:text-left">
            <p className="font-bold text-white">© {new Date().getFullYear()} AltGruas Control</p>
            <p className="text-[11px] text-white/50">
              Gestão de Frota, Gruas e Elevadores de Cremalheira
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold">
            <Link
              to="/privacidade"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Privacidade
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/termos?modo=leitura"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Termos de Uso
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/lgpd"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              LGPD
            </Link>
            <span className="text-white/30">•</span>
            <Link
              to="/direitos-autorais"
              className="text-white/80 hover:text-[#F48224] hover:underline transition-colors"
            >
              Direitos Autorais
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleAvancar}
              size="sm"
              className="bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold text-xs h-8 px-4 rounded-xl shadow-md gap-1"
            >
              <span>Entrar no Sistema</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </footer>

      {/* Modal de Convite de Usuário */}
      <ModalConviteUsuario
        open={modalConviteAberto}
        onOpenChange={setModalConviteAberto}
        usuario={{
          nome: nomeUsuario,
          email: user?.email || '',
          papel: profile?.papel || perfilEfetivoId,
          construtoraNome: vinculoEmpresa,
        }}
        isAdmin={isAdmin}
      />

      {/* Modal Explicativo / Stepper do Fluxo de Orçamento */}
      <ModalTutorialOrcamento
        open={modalOrcamentoTutorialAberto}
        onOpenChange={setModalOrcamentoTutorialAberto}
        onIrParaSolicitacao={handleIrParaOrcamento}
      />
    </div>
  )
}
