import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ClipboardList,
  RefreshCw,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  DollarSign,
  UserPlus,
  Inbox,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import {
  TIPOS_SOLICITACAO_MAP,
  STATUS_SOLICITACAO_MAP,
  URGENCIA_MAP,
} from '@/data/contatotecgruasData'
import { SecaoSolicitacoesAcesso } from '@/components/SecaoSolicitacoesAcesso'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const STATUS_STYLES: Record<string, string> = {
  recebida: 'bg-amber-100 text-amber-800 border-amber-200',
  em_analise: 'bg-blue-100 text-blue-800 border-blue-200',
  agendada: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  em_execucao: 'bg-violet-100 text-violet-800 border-violet-200',
  concluida: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelada: 'bg-slate-200 text-slate-700 border-slate-300',
  recusada: 'bg-rose-100 text-rose-800 border-rose-200',
}

function dataRelativa(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

/**
 * Painel interno da equipe tecgruas em /solicitacoes: fila de solicitações de
 * serviço abertas pelo portal da construtora (e fila de pedidos de acesso ao
 * app em ?aba=acesso, link usada pela notificação do Layout). O guard
 * SolicitacoesRoute já garante que só perfil interno autorizado chega aqui.
 */
export default function Solicitacoes() {
  const { solicitacoes, recarregarSolicitacoes } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()
  const abaAcesso = searchParams.get('aba') === 'acesso'

  const [recarregando, setRecarregando] = useState(false)
  const [filtroStatus, setFiltroStatus] = useState('todos')
  const [filtroUrgencia, setFiltroUrgencia] = useState('todos')

  const lista = useMemo(() => {
    return solicitacoes
      .filter((s) => (filtroStatus === 'todos' ? true : s.status === filtroStatus))
      .filter((s) => (filtroUrgencia === 'todos' ? true : s.urgencia === filtroUrgencia))
      .sort((a, b) => (b.recebidaEm || '').localeCompare(a.recebidaEm || ''))
  }, [solicitacoes, filtroStatus, filtroUrgencia])

  const pendentes = solicitacoes.filter((s) => s.status === 'recebida').length

  const handleRecarregar = async () => {
    setRecarregando(true)
    try {
      await recarregarSolicitacoes()
    } finally {
      setRecarregando(false)
    }
  }

  const trocarAba = (aba: 'servico' | 'acesso') => {
    setSearchParams(aba === 'acesso' ? { aba: 'acesso' } : {}, { replace: true })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Cabeçalho + abas (serviço / acesso) */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142857]/10 text-[#142857] text-xs font-bold tracking-wide uppercase mb-1">
            <ClipboardList className="w-3.5 h-3.5 text-[#FF9742]" />
            Equipe interna tecgruas
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#142857] tracking-tight">
            {abaAcesso ? 'Fila de Acessos ao App' : 'Solicitações de Serviço'}
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            {abaAcesso
              ? 'Pedidos de acesso enviados pelo formulário público, aguardando aprovação ou recusa.'
              : 'Ordens de serviço e orçamentos abertos pelas construtoras, com status em tempo real.'}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            variant={abaAcesso ? 'outline' : 'default'}
            size="sm"
            onClick={() => trocarAba('servico')}
            className={`text-xs font-bold h-10 rounded-xl ${
              abaAcesso ? 'text-[#142857]' : 'bg-[#142857] hover:bg-[#142753] text-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            Serviço
            {pendentes > 0 && (
              <Badge className="ml-1 bg-[#FF9742] text-white text-[10px] px-1.5 py-0">
                {pendentes}
              </Badge>
            )}
          </Button>
          <Button
            variant={abaAcesso ? 'default' : 'outline'}
            size="sm"
            onClick={() => trocarAba('acesso')}
            className={`text-xs font-bold h-10 rounded-xl ${
              abaAcesso ? 'bg-[#142857] hover:bg-[#142753] text-white' : 'text-[#142857]'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            Acessos
          </Button>
          {!abaAcesso && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRecarregar}
              disabled={recarregando}
              className="text-xs font-bold h-10 rounded-xl text-[#142857]"
              aria-label="Recarregar solicitações"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${recarregando ? 'animate-spin' : ''}`} />
            </Button>
          )}
        </div>
      </div>

      {abaAcesso ? (
        <SecaoSolicitacoesAcesso />
      ) : (
        <>
          {/* Filtros */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="space-y-1">
              <label
                htmlFor="filtro-status"
                className="text-[11px] font-bold text-slate-600 uppercase tracking-wide"
              >
                Status
              </label>
              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger id="filtro-status" className="h-9 w-40 text-xs">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos" className="text-xs">
                    Todos
                  </SelectItem>
                  {Object.entries(STATUS_SOLICITACAO_MAP).map(([key, info]) => (
                    <SelectItem key={key} value={key} className="text-xs">
                      {info.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="filtro-urgencia"
                className="text-[11px] font-bold text-slate-600 uppercase tracking-wide"
              >
                Urgência
              </label>
              <Select value={filtroUrgencia} onValueChange={setFiltroUrgencia}>
                <SelectTrigger id="filtro-urgencia" className="h-9 w-40 text-xs">
                  <SelectValue placeholder="Urgência" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos" className="text-xs">
                    Todas
                  </SelectItem>
                  {Object.entries(URGENCIA_MAP).map(([key, info]) => (
                    <SelectItem key={key} value={key} className="text-xs">
                      {info.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <span className="text-xs text-slate-500 mt-4">
              {lista.length} solicitação(ões) exibida(s)
            </span>
          </div>

          {/* Listagem */}
          {lista.length === 0 ? (
            <Card className="rounded-3xl border-slate-200">
              <CardContent className="p-10 text-center space-y-2">
                <Inbox className="w-10 h-10 text-slate-300 mx-auto" aria-hidden="true" />
                <p className="text-sm font-bold text-slate-700">Nenhuma solicitação encontrada</p>
                <p className="text-xs text-slate-500">
                  Quando uma construtora abrir um chamado pelo portal, ele aparece aqui.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {lista.map((sol) => {
                const tipoInfo = TIPOS_SOLICITACAO_MAP[sol.tipo]
                const statusInfo = STATUS_SOLICITACAO_MAP[sol.status]
                const urgenciaInfo = URGENCIA_MAP[sol.urgencia]
                const isOrcamento = sol.tipoFluxo === 'orcamento'
                return (
                  <Card key={sol.id} className="rounded-2xl border-slate-200 shadow-sm">
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#142857] leading-snug">
                            {tipoInfo?.label || sol.tipo}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
                            {isOrcamento ? (
                              <>
                                <DollarSign className="w-3 h-3 text-[#FF9742]" /> Orçamento
                              </>
                            ) : (
                              <>
                                <Wrench className="w-3 h-3 text-[#142857]" /> Ordem de serviço
                              </>
                            )}
                            {sol.equipamentoModelo && (
                              <span className="text-slate-400">
                                · {sol.equipamentoModelo}
                                {sol.equipamentoSerie ? ` (Série ${sol.equipamentoSerie})` : ''}
                              </span>
                            )}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <Badge
                            variant="outline"
                            className={`text-[10px] font-bold px-2 py-0 ${
                              STATUS_STYLES[sol.status] || 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {statusInfo?.label || sol.status}
                          </Badge>
                          {sol.urgencia === 'urgente' ? (
                            <Badge className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> Urgente
                            </Badge>
                          ) : (
                            <span className="text-[10px] text-slate-400">
                              {urgenciaInfo?.label || sol.urgencia}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed line-clamp-4">
                        {sol.descricao}
                      </p>

                      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                        {sol.empresaSolicitante && (
                          <p className="font-semibold text-[#142857]">{sol.empresaSolicitante}</p>
                        )}
                        {sol.solicitanteNome && <p>Solicitante: {sol.solicitanteNome}</p>}
                        {sol.obraNome && <p>Obra: {sol.obraNome}</p>}
                        {sol.contatoTelefone && <p>Contato: {sol.contatoTelefone}</p>}
                        <p className="flex items-center gap-1 text-slate-400">
                          <Clock className="w-3 h-3" />
                          Recebida em {dataRelativa(sol.recebidaEm)}
                        </p>
                      </div>

                      {sol.fotoUrl && (
                        <a
                          href={sol.fotoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#EA7A1E] hover:underline"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Ver foto anexada
                        </a>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          <p className="text-[11px] text-slate-400">
            Precisa acompanhar alertas da frota?{' '}
            <Link to="/alertas" className="font-bold text-[#142857] hover:underline">
              Abrir central de alertas
            </Link>
            .
          </p>
        </>
      )}
    </div>
  )
}
