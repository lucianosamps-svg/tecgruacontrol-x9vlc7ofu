import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  Building2,
  CheckCircle2,
  UserPlus,
  ChevronDown,
  Calculator,
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { ModalSolicitarAcesso } from '@/components/ModalSolicitarAcesso'
import { ROTA_ORCAMENTO_INTERNA } from '@/config/links'

const logotecgruasControl =
  'data:image/png;base64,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'
import { APP_VERSION } from '@/config/version'

export default function Login() {
  const navigate = useNavigate()
  const {
    signIn,
    signUp,
    hasAnyUser,
    loading: authLoading,
    resetPasswordForEmail,
    resendConfirmationEmail,
    isLadoCliente,
  } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [modalSolicitarAcessoOpen, setModalSolicitarAcessoOpen] = useState(false)
  const [beneficiosAbertos, setBeneficiosAbertos] = useState(false)

  // Mensagem de expiração de sessão passada via sessionStorage
  React.useEffect(() => {
    try {
      const msg = sessionStorage.getItem('tecgruas_session_expired_message')
      if (msg) {
        setErrorMessage(msg)
        toast.error(msg, {
          description: 'Sua autenticação não está mais ativa. Informe suas credenciais.',
          duration: 6000,
        })
        sessionStorage.removeItem('tecgruas_session_expired_message')
      }
    } catch {
      // ignora se sessionStorage indisponível
    }
  }, [])

  // Modos alternativos: Login normal, Esqueci minha senha, Reenviar confirmação
  const [modoAuth, setModoAuth] = useState<'login' | 'esqueci' | 'reenviar'>('login')
  const [solicitandoReset, setSolicitandoReset] = useState(false)

  // Modo bootstrap: se não houver nenhum usuário cadastrado no sistema
  const isBootstrapMode = hasAnyUser === false
  const [nomeAdmin, setNomeAdmin] = useState('')
  const [concordaTermosBootstrap, setConcordaTermosBootstrap] = useState(false)

  // Ação para Solicitar Orçamento:
  // Abre o wizard nativo definitivo de orçamento (/solicitar-acesso)
  const handleIrParaOrcamento = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    try {
      navigate(ROTA_ORCAMENTO_INTERNA)
    } catch {
      window.location.assign(ROTA_ORCAMENTO_INTERNA)
    }
  }

  // Handler para redefinição de senha
  const handleEsqueciSenha = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim()) {
      setErrorMessage('Informe seu e-mail para receber as instruções de recuperação.')
      return
    }

    setSolicitandoReset(true)
    try {
      const { error } = await resetPasswordForEmail(email.trim())
      if (error) {
        const msgOriginal = String(error.message || '')
        const msgLower = msgOriginal.toLowerCase()
        if (msgLower.includes('rate limit') || msgLower.includes('429')) {
          setErrorMessage(
            'Limite de envio temporário atingido no serviço de e-mail. Aguarde alguns minutos e tente novamente.',
          )
        } else if (msgLower.includes('redirect')) {
          setErrorMessage(
            'O servidor de acesso não está aceitando o endereço de retorno do link. Avise o suporte tecgruas — nada foi enviado.',
          )
        } else if (msgLower.includes('failed to fetch') || msgLower.includes('network')) {
          setErrorMessage(
            'Não foi possível conectar ao servidor de acesso. Verifique sua internet e tente novamente — nada foi enviado.',
          )
        } else {
          setErrorMessage(
            msgOriginal
              ? `Não foi possível enviar o e-mail de recuperação: ${msgOriginal}`
              : 'Não foi possível enviar o e-mail de recuperação. Tente novamente e, se persistir, fale com o suporte.',
          )
        }
        console.error('[login] Erro ao solicitar redefinição de senha:', error)
      } else {
        setSuccessMessage(
          'Pedido de recuperação registrado. Se este e-mail estiver cadastrado no tecgruas control, o link para definir a nova senha chega em alguns minutos — verifique também a caixa de spam.',
        )
        toast.success('Pedido de recuperação registrado!', {
          description: 'Se o e-mail estiver cadastrado, o link chega em alguns minutos.',
        })
      }
    } catch (err: any) {
      console.error('[login] Exceção ao solicitar redefinição de senha:', err)
      setErrorMessage(
        'Não foi possível enviar o e-mail de recuperação agora. Verifique sua internet e tente novamente; se persistir, fale com o suporte tecgruas.',
      )
    } finally {
      setSolicitandoReset(false)
    }
  }

  // Handler para reenvio de confirmação de cadastro
  const handleReenviarConfirmacao = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim()) {
      setErrorMessage('Informe seu e-mail para reenviar a confirmação.')
      return
    }

    setSolicitandoReset(true)
    try {
      const { error } = await resendConfirmationEmail(email.trim())
      if (error) {
        const msg = (error.message || '').toLowerCase()
        if (msg.includes('rate limit') || msg.includes('429')) {
          setErrorMessage(
            'Limite de envio temporário atingido no serviço de e-mail. Por favor, aguarde alguns minutos antes de solicitar um novo link.',
          )
        } else {
          setErrorMessage(error.message || 'Erro ao reenviar confirmação.')
        }
      } else {
        setSuccessMessage(
          'Novo e-mail de confirmação enviado! Acesse o link recebido para ativar sua conta no tecgruas control.',
        )
        toast.success('Confirmação reenviada com sucesso!')
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Erro ao reenviar e-mail de confirmação.')
    } finally {
      setSolicitandoReset(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!email.trim() || !password) {
      setErrorMessage('Informe seu e-mail e sua senha.')
      return
    }

    if (password.length < 6) {
      setErrorMessage('A senha deve ter no mínimo 6 caracteres.')
      return
    }

    if (isBootstrapMode && !concordaTermosBootstrap) {
      setErrorMessage(
        'Você deve ler e aceitar os Termos de Uso e a Política de Privacidade para criar a conta de Administrador.',
      )
      return
    }

    setSubmitting(true)

    try {
      if (isBootstrapMode) {
        // Criar o primeiro usuário (Bootstrap Admin)
        const { error, data } = await signUp(
          email.trim(),
          password,
          nomeAdmin.trim() || 'Administrador tecgruas',
          'admin',
        )

        if (error) {
          console.error('Erro no bootstrap admin:', error)
          setErrorMessage(
            error.message.includes('already registered')
              ? 'Este e-mail já foi registrado. Tente entrar.'
              : error.message || 'Falha ao criar o administrador inicial.',
          )
        } else {
          toast.success('Administrador inicial criado com sucesso!', {
            description: 'Bem-vindo ao tecgruas control como Administrador.',
          })
          // Se a sessão já foi iniciada pelo Supabase
          if (data?.session) {
            navigate('/', { replace: true })
          } else {
            // Tenta logar em seguida caso o Supabase não devolva sessão imediata
            const loginRes = await signIn(email.trim(), password)
            if (!loginRes.error) {
              navigate('/', { replace: true })
            }
          }
        }
      } else {
        // Fluxo de login padrão
        const { error } = await signIn(email.trim(), password)
        if (error) {
          console.error('Erro ao autenticar:', error)
          if (
            error.message.includes('Invalid login credentials') ||
            error.message.includes('invalid_grant')
          ) {
            setErrorMessage('E-mail ou senha incorretos. Verifique suas credenciais.')
          } else if (error.message.includes('Email not confirmed')) {
            setErrorMessage('E-mail ainda não confirmado. Verifique sua caixa de entrada.')
          } else {
            setErrorMessage(error.message || 'Erro ao realizar login.')
          }
        } else {
          toast.success('Login realizado com sucesso!')
          navigate('/', { replace: true })
        }
      }
    } catch (err: any) {
      console.error('Erro inesperado no login:', err)
      setErrorMessage('Ocorreu um erro inesperado ao conectar ao servidor.')
    } finally {
      setSubmitting(false)
    }
  }

  const rolarParaSolicitacao = () => {
    const el = document.getElementById('secao-solicitar-acesso-login')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const rolarParaFormulario = () => {
    const el = document.getElementById('card-login-formulario')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    const inputEmail = document.getElementById('login-input-email')
    if (inputEmail) {
      setTimeout(() => {
        inputEmail.focus()
      }, 350)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#0B162F] bg-radial-[at_top] from-[#132651] via-[#0B162F] to-[#080F21] flex flex-col justify-between items-center text-[#15203A] font-sans antialiased selection:bg-[#FF9742]/30 overflow-x-hidden">
      {/* Background Decorativo sutil */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#1D3A7E]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF9742]/15 blur-3xl" />
      </div>

      {/* Cabeçalho Superior da tela /login: concentra identidade, tagline, links legais e botão de acesso */}
      <header className="relative z-20 w-full bg-[#080F21]/90 backdrop-blur-md border-b border-white/10 px-3 sm:px-6 py-3 sm:py-3.5 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-4 text-xs text-white/80">
          {/* Identidade tecgruas control + Tagline institucional */}
          <div className="text-center md:text-left min-w-0">
            <p className="font-bold text-white text-xs sm:text-sm tracking-tight flex items-center justify-center md:justify-start gap-1.5">
              <span>© {new Date().getFullYear()} tecgruas control</span>
            </p>
            <p className="text-[10px] sm:text-[11px] text-white/60 leading-tight mt-0.5 truncate max-w-xl">
              Gestão de Frota, Gruas e Elevadores de Cremalheira
            </p>
          </div>

          {/* Links legais institucionais */}
          <nav
            aria-label="Links institucionais e legais"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold text-white/75"
          >
            <Link
              to="/privacidade"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Privacidade
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/termos?modo=leitura"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Termos de Uso
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/lgpd"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              LGPD
            </Link>
            <span className="text-white/30 select-none">•</span>
            <Link
              to="/direitos-autorais"
              className="text-white/80 hover:text-[#FF9742] hover:underline transition-colors py-0.5 px-1 rounded"
            >
              Direitos Autorais
            </Link>
          </nav>

          {/* Botão Entrar no Sistema -> scroll suave / foco no formulário */}
          <div className="flex items-center shrink-0">
            <Button
              type="button"
              onClick={rolarParaFormulario}
              size="sm"
              className="bg-white/15 hover:bg-white/25 active:bg-white/30 text-white border border-white/20 font-bold text-xs h-8 sm:h-8.5 px-3.5 sm:px-4 rounded-xl shadow-md gap-1.5 transition-all hover:scale-[1.02]"
            >
              <span>Entrar no Sistema</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Conteúdo Central: Card do Formulário */}
      <main className="relative z-10 w-full max-w-md mx-auto px-3 py-6 sm:py-8 my-auto">
        {/* Card Principal */}
        <div
          id="card-login-formulario"
          className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden w-full scroll-mt-20"
        >
          {/* Topo Brand tecgruas com Logomarca Oficial em Capa Harmonizada */}
          <div className="bg-[#0E1B3B] text-white p-3.5 sm:p-6 text-center relative overflow-hidden border-b border-white/10">
            {/* Padrão de brilho sutil */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Bloco de Capa da Logomarca Oficial com cantos arredondados e sombra */}
              <div className="relative mb-1.5 sm:mb-2.5 flex items-center justify-center p-1 rounded-2xl bg-[#0D1935] ring-1 ring-white/15 shadow-xl transition-transform hover:scale-[1.02] max-w-[190px] sm:max-w-[240px]">
                <img
                  src={logotecgruasControl}
                  alt="tecgruas control - Gestão de Gruas e Elevadores"
                  className="w-32 sm:w-48 h-auto object-contain rounded-xl max-h-24 sm:max-h-36 drop-shadow-md select-none"
                  loading="eager"
                />
              </div>

              <p className="text-[11px] sm:text-xs text-white/85 font-medium max-w-sm leading-relaxed px-1">
                Gestão de frota, gruas e elevadores de cremalheira. Rastreabilidade, controles,
                diagnóstico de risco e implantação de POPs.
              </p>
            </div>
          </div>

          {/* Banner de Modo Primeiro Acesso (Bootstrap) */}
          {isBootstrapMode && (
            <div className="bg-amber-50 border-b border-amber-200/80 px-4 sm:px-6 py-3 sm:py-3.5 flex items-start gap-2.5 sm:gap-3">
              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-[#FF9742]" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-amber-900">Primeiro Acesso ao Sistema</p>
                <p className="text-amber-800/90 text-[11px] leading-snug mt-0.5">
                  Nenhum usuário cadastrado ainda. A primeira conta criada terá automaticamente
                  papel de <strong>Administrador Geral</strong>.
                </p>
              </div>
            </div>
          )}

          {/* Formulário de Autenticação */}
          <div className="p-4 sm:p-7 md:p-8">
            <div className="mb-4 sm:mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                {isBootstrapMode
                  ? 'Criar Conta de Administrador'
                  : modoAuth === 'esqueci'
                    ? 'Redefinir Senha de Acesso'
                    : modoAuth === 'reenviar'
                      ? 'Reenviar E-mail de Confirmação'
                      : 'Entrar'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isBootstrapMode
                  ? 'Defina o e-mail e senha para configurar a conta mestre da sua empresa.'
                  : modoAuth === 'esqueci'
                    ? 'Enviaremos um link seguro para o seu e-mail para cadastrar uma nova senha.'
                    : modoAuth === 'reenviar'
                      ? 'Não recebeu o e-mail de ativação? Reenvie o link com o modelo oficial tecgruas.'
                      : 'E-mail cadastrado pela administração'}
              </p>
            </div>

            {/* Faixa compacta/colapsável de benefícios do tecgruas (não empurra o formulário) */}
            {modoAuth === 'login' && !isBootstrapMode && (
              <div className="mb-4 rounded-xl bg-slate-50 border border-slate-200/80 overflow-hidden text-xs transition-all">
                <button
                  type="button"
                  onClick={() => setBeneficiosAbertos((v) => !v)}
                  className="w-full p-2.5 flex items-center justify-between text-left hover:bg-slate-100/60 transition-colors"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#142857] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FF9742]" />
                    <span>O que você faz no tecgruas</span>
                  </span>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                    <span>{beneficiosAbertos ? 'Ocultar' : 'Conhecer'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#142857] transition-transform duration-200 ${
                        beneficiosAbertos ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {beneficiosAbertos && (
                  <div className="px-3 pb-3 pt-1 space-y-1.5 border-t border-slate-200/60 bg-white/70 text-slate-700 animate-fade-in">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                      <span>Ficha técnica e histórico completo por equipamento</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9742] shrink-0 mt-0.5" />
                      <span>Registros offline em campo (funciona mesmo sem internet)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2A4C9D] shrink-0 mt-0.5" />
                      <span>Apoio à rastreabilidade com ART, laudo e organização NR-18/35</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-shake">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium leading-relaxed">{errorMessage}</p>
                  {errorMessage.includes('não confirmado') && (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null)
                        setModoAuth('reenviar')
                      }}
                      className="text-xs font-bold underline text-[#142857] hover:text-[#FF9742] block"
                    >
                      Clique aqui para reenviar e-mail de confirmação
                    </button>
                  )}
                </div>
              </div>
            )}

            {successMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">{successMessage}</span>
              </div>
            )}

            {modoAuth === 'esqueci' ? (
              /* FORMULÁRIO DE ESQUECI MINHA SENHA */
              <form onSubmit={handleEsqueciSenha} className="space-y-4">
                <div>
                  <Label className="text-xs font-semibold text-slate-700">
                    E-mail Cadastrado *
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="login-input-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={solicitandoReset}
                  className="w-full h-11 bg-[#142857] hover:bg-[#112146] text-white font-bold text-xs rounded-xl shadow-md transition-all hover:shadow-lg mt-2 flex items-center justify-center gap-2"
                >
                  {solicitandoReset ? (
                    <span>Enviando link...</span>
                  ) : (
                    <>
                      <span>Enviar Link de Recuperação</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModoAuth('login')
                      setErrorMessage(null)
                      setSuccessMessage(null)
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#142857] transition-colors"
                  >
                    &larr; Voltar para o Login
                  </button>
                </div>
              </form>
            ) : modoAuth === 'reenviar' ? (
              /* FORMULÁRIO DE REENVIAR CONFIRMAÇÃO */
              <form onSubmit={handleReenviarConfirmacao} className="space-y-4">
                <div>
                  <Label className="text-xs font-semibold text-slate-700">
                    E-mail de Cadastro *
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={solicitandoReset}
                  className="w-full h-11 bg-[#FF9742] hover:bg-[#E68231] text-white font-bold text-xs rounded-xl shadow-md transition-all hover:shadow-lg mt-2 flex items-center justify-center gap-2"
                >
                  {solicitandoReset ? (
                    <span>Reenviando confirmação...</span>
                  ) : (
                    <>
                      <span>Reenviar E-mail de Confirmação</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModoAuth('login')
                      setErrorMessage(null)
                      setSuccessMessage(null)
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#142857] transition-colors"
                  >
                    &larr; Voltar para o Login
                  </button>
                </div>
              </form>
            ) : (
              /* FORMULÁRIO PADRÃO DE LOGIN OU BOOTSTRAP */
              <form onSubmit={handleSubmit} className="space-y-4">
                {isBootstrapMode && (
                  <div>
                    <Label className="text-xs font-semibold text-slate-700">Nome Completo *</Label>
                    <div className="relative mt-1">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        type="text"
                        required
                        value={nomeAdmin}
                        onChange={(e) => setNomeAdmin(e.target.value)}
                        placeholder="Ex: Carlos Mota (Gestor Geral)"
                        className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-xs font-semibold text-slate-700">E-mail de Acesso *</Label>
                  <div className="relative mt-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@tecgruas.com.br"
                      className="pl-9 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs font-semibold text-slate-700">Senha *</Label>
                    {!isBootstrapMode && (
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage(null)
                          setSuccessMessage(null)
                          setModoAuth('esqueci')
                        }}
                        className="text-[11px] font-semibold text-[#142857] hover:text-[#FF9742] hover:underline transition-colors"
                      >
                        Esqueci minha senha
                      </button>
                    )}
                    {isBootstrapMode && (
                      <span className="text-[11px] text-slate-400">mínimo 6 caracteres</span>
                    )}
                  </div>
                  <div className="relative mt-1">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pl-9 pr-10 h-11 text-xs bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#142857]"
                      autoComplete={isBootstrapMode ? 'new-password' : 'current-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Checkbox obrigatório no cadastro / primeiro acesso (bootstrap) */}
                {isBootstrapMode && (
                  <div className="pt-1 pb-1">
                    <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100/60 transition-colors">
                      <input
                        type="checkbox"
                        checked={concordaTermosBootstrap}
                        onChange={(e) => setConcordaTermosBootstrap(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#142857] focus:ring-[#142857] cursor-pointer shrink-0"
                        required
                      />
                      <span className="text-xs text-slate-700 leading-snug">
                        Li e concordo com os{' '}
                        <Link
                          to="/termos?modo=leitura"
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-[#142857] hover:underline inline-flex items-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Termos de Uso
                        </Link>{' '}
                        e a{' '}
                        <Link
                          to="/privacidade"
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-[#142857] hover:underline inline-flex items-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Política de Privacidade
                        </Link>{' '}
                        do tecgruas control (apoio à rastreabilidade NR-18/NR-35).
                      </span>
                    </label>
                  </div>
                )}

                {/* Botão Entrar e Botão Solicitar Orçamento */}
                <div className="mt-2 space-y-2">
                  <Button
                    type="submit"
                    disabled={submitting || authLoading}
                    className="w-full h-12 bg-[#142857] hover:bg-[#112146] text-white font-bold text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2 min-h-[48px]"
                  >
                    {submitting ? (
                      <span>Processando...</span>
                    ) : isBootstrapMode ? (
                      <>
                        <span>Criar Administrador & Acessar</span>
                        <Sparkles className="w-4 h-4 text-[#FF9742]" />
                      </>
                    ) : (
                      <>
                        <span>Entrar</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    onClick={handleIrParaOrcamento}
                    className="w-full h-12 bg-[#F48224] hover:bg-[#E07116] text-white font-black text-sm rounded-xl shadow-md transition-all hover:shadow-lg flex items-center justify-center gap-2 min-h-[48px] border-2 border-[#F48224] cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-white" />
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="w-4 h-4 text-white/80" />
                  </Button>
                </div>

                {!isBootstrapMode && (
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage(null)
                        setSuccessMessage(null)
                        setModoAuth('reenviar')
                      }}
                      className="text-[11px] text-slate-500 hover:text-[#142857] transition-colors"
                    >
                      Não recebeu a confirmação de cadastro?{' '}
                      <span className="underline font-semibold text-[#142857]">Reenviar</span>
                    </button>
                  </div>
                )}
              </form>
            )}

            {/* Affordance visual de rolagem: sinaliza claramente que há mais conteúdo abaixo */}
            <div className="mt-4 pt-3 flex flex-col items-center justify-center text-center">
              <button
                type="button"
                onClick={rolarParaSolicitacao}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-[#FF9742]/10 text-slate-600 hover:text-[#FF9742] text-[11px] font-bold transition-all border border-slate-200/70 hover:border-[#FF9742]/40"
              >
                <span>Ainda não tem acesso? Role para ver</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#FF9742] animate-bounce" />
              </button>
            </div>

            {/* Solicitação de Acesso ao App e Apoio Suporte */}
            <div
              id="secao-solicitar-acesso-login"
              className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 scroll-mt-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-amber-50/80 border border-amber-300/80 text-xs shadow-sm ring-1 ring-amber-200/50">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#142857] flex items-center justify-center shrink-0 shadow-xs">
                    <UserPlus className="w-4 h-4 text-[#FF9742]" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-slate-900 block leading-tight">
                      Ainda não tem acesso?
                    </span>
                    <span className="text-[11px] text-slate-600 block mt-0.5">
                      Orçamentos, solicitações e liberação de equipe técnica.
                    </span>
                  </div>
                </div>

                <div className="flex items-center shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setModalSolicitarAcessoOpen(true)}
                    className="w-full sm:w-auto h-9 sm:h-8 px-4 text-xs font-bold bg-[#FF9742] hover:bg-[#E68231] text-white shadow-sm shrink-0 gap-1.5"
                  >
                    <span>Solicitar Acesso</span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-600">
                <div className="flex items-start gap-2">
                  <User className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-800">Dúvidas cadastrais?</span> Fale
                    com o Plantão tecgruas.
                  </div>
                </div>
                <a
                  href="mailto:suporte@tecgruas.com.br?subject=Solicita%C3%A7%C3%A3o%20de%20Acesso%20-%20tecgruas%20Control"
                  className="font-bold text-[#142857] hover:text-[#FF9742] hover:underline self-start sm:self-auto pl-5 sm:pl-0"
                >
                  Fale com o suporte &rarr;
                </a>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-slate-500">
                <Building2 className="w-3.5 h-3.5 text-[#142857] shrink-0 mt-0.5" />
                <span className="break-words">
                  Apoio à rastreabilidade de cada serviço, ART e relatório técnico por responsável
                  habilitado conforme NR-18/NR-35.
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé da tela /login enxuto: apenas copyright (sem links ou botões duplicados) */}
      <footer className="relative z-10 w-full text-center text-xs text-slate-400/80 py-4 px-3 border-t border-white/5">
        <p>© {new Date().getFullYear()} tecgruas control</p>
      </footer>

      {/* Modal Público de Solicitação de Acesso ao App */}
      <ModalSolicitarAcesso
        open={modalSolicitarAcessoOpen}
        onOpenChange={setModalSolicitarAcessoOpen}
      />
    </div>
  )
}
