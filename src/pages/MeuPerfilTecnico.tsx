import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import {
  carregarTecnicosPerfis,
  carregarVinculosTecnicosObras,
  salvarTecnicoPerfil,
} from '@/services/documentosContratosService'
import { carregarMinhaAgenda } from '@/services/atendimentoService'
import { ModalTecnicoPerfil } from '@/components/documentos/ModalTecnicoPerfil'
import type {
  TecnicoPerfil,
  TecnicoCertificado,
  VinculoTecnicoObra,
} from '@/types/documentosContratos'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import {
  User,
  Award,
  CalendarCheck,
  Building2,
  Loader2,
  Pencil,
  ShieldCheck,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react'

// Página "Meu Perfil Técnico" (rota /meu-perfil-tecnico).
// Era um item do menu sem página: o técnico clicava e caía no 404 — parecia
// que "o perfil técnico não estava aparecendo". Aqui o usuário vê o registro
// dele em tecnicos_perfis (achado por user_id, e-mail ou nome), os
// certificados com validade e as escalações em obras.

const rotuloStatusEscalacao: Record<string, { texto: string; classe: string }> = {
  aprovado: { texto: 'Apto', classe: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  alerta: { texto: 'Atenção', classe: 'bg-amber-100 text-amber-800 border-amber-200' },
  bloqueado_vencido: {
    texto: 'Bloqueado (certificado vencido)',
    classe: 'bg-red-100 text-red-800 border-red-200',
  },
}

function statusCertificado(cert: TecnicoCertificado): {
  vencido: boolean
  texto: string
  classe: string
} {
  if (!cert.dataValidade) {
    return {
      vencido: false,
      texto: 'Sem validade informada',
      classe: 'bg-slate-100 text-slate-700 border-slate-200',
    }
  }
  const vencido = new Date(cert.dataValidade) < new Date(new Date().toDateString())
  return vencido
    ? {
        vencido: true,
        texto: `Vencido em ${cert.dataValidade}`,
        classe: 'bg-red-100 text-red-800 border-red-200',
      }
    : {
        vencido: false,
        texto: `Válido até ${cert.dataValidade}`,
        classe: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      }
}

export default function MeuPerfilTecnico() {
  const { user, profile, isTecnico, isAdmin, isGestor } = useAuth()

  const [carregando, setCarregando] = useState(true)
  const [tecnicos, setTecnicos] = useState<TecnicoPerfil[]>([])
  const [vinculos, setVinculos] = useState<VinculoTecnicoObra[]>([])
  const [totalAgenda, setTotalAgenda] = useState(0)

  const [modalEdicaoAberto, setModalEdicaoAberto] = useState(false)

  const userEmail = (profile?.email || user?.email || '').toLowerCase().trim()
  const userName = (profile?.nome || user?.user_metadata?.nome_completo || '').toLowerCase().trim()

  const carregar = useCallback(async () => {
    setCarregando(true)
    try {
      const [tecs, vins] = await Promise.all([
        carregarTecnicosPerfis(),
        carregarVinculosTecnicosObras(),
      ])
      setTecnicos(tecs)
      setVinculos(vins)
      if (user?.id) {
        const agenda = await carregarMinhaAgenda(user.id).catch(() => [])
        setTotalAgenda(agenda.length)
      }
    } catch (err) {
      console.error('Erro ao carregar Meu Perfil Técnico:', err)
    } finally {
      setCarregando(false)
    }
  }, [user?.id])

  useEffect(() => {
    carregar()
  }, [carregar])

  // Registro do técnico logado: mesma regra de casamento usada na Central de
  // Documentos (user_id, e-mail ou nome completo) para não duplicar critério.
  const meuPerfil = useMemo(() => {
    return (
      tecnicos.find((t) => t.userId && t.userId === user?.id) ||
      tecnicos.find((t) => t.email && t.email.toLowerCase().trim() === userEmail) ||
      tecnicos.find((t) => userName && t.nomeCompleto.toLowerCase().trim() === userName) ||
      null
    )
  }, [tecnicos, user?.id, userEmail, userName])

  const meusVinculos = useMemo(() => {
    if (!meuPerfil) return []
    const ids = new Set<string>([meuPerfil.id])
    if (meuPerfil.userId) ids.add(meuPerfil.userId)
    return vinculos.filter(
      (v) =>
        (v.tecnicoId && ids.has(v.tecnicoId)) ||
        (v.tecnico?.userId && ids.has(v.tecnico.userId)) ||
        (v.tecnico?.email && v.tecnico.email.toLowerCase().trim() === userEmail),
    )
  }, [vinculos, meuPerfil, userEmail])

  const handleSalvo = async (tecnico: TecnicoPerfil) => {
    // O modal já gravou o registro; este segundo upsert só garante o vínculo
    // com a conta (user_id/e-mail). O id tem que preservar o do técnico recém-
    // criado quando ainda não havia ficha vinculada (senão criaria duplicado).
    const { error } = await salvarTecnicoPerfil({
      ...(meuPerfil || {}),
      ...tecnico,
      id: meuPerfil?.id || tecnico.id,
      email: meuPerfil?.email || userEmail || tecnico.email,
      userId: meuPerfil?.userId || user?.id || null,
    })
    if (error) {
      toast.error('Não foi possível salvar o perfil técnico.')
      return
    }
    toast.success('Perfil técnico salvo com sucesso!')
    setModalEdicaoAberto(false)
    await carregar()
  }

  if (carregando) {
    return (
      <div className="flex items-center justify-center py-24" role="status" aria-live="polite">
        <Loader2 className="w-8 h-8 animate-spin text-[#1D3A7C]" aria-hidden="true" />
        <span className="sr-only">Carregando perfil técnico…</span>
      </div>
    )
  }

  return (
    <div className="space-y-6" aria-label="Meu Perfil Técnico">
      {/* Cabeçalho com a identificação do técnico */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between space-y-0">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 border border-slate-200">
              {meuPerfil?.fotoUrl ? (
                <AvatarImage src={meuPerfil.fotoUrl} alt={`Foto de ${meuPerfil.nomeCompleto}`} />
              ) : null}
              <AvatarFallback aria-hidden="true">
                <User className="w-8 h-8 text-slate-400" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">
                {meuPerfil?.nomeCompleto || profile?.nome || 'Perfil técnico não cadastrado'}
              </CardTitle>
              <CardDescription>
                {meuPerfil
                  ? `${meuPerfil.funcao.charAt(0).toUpperCase()}${meuPerfil.funcao.slice(1)}${
                      meuPerfil.experienciaTempo ? ` · ${meuPerfil.experienciaTempo}` : ''
                    }`
                  : 'Nenhum registro técnico vinculado à sua conta ainda.'}
              </CardDescription>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {meuPerfil?.status && (
                  <Badge
                    variant="outline"
                    className={
                      meuPerfil.status === 'ativo'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-amber-100 text-amber-800 border-amber-200'
                    }
                  >
                    {meuPerfil.status === 'ativo' ? 'Ativo' : 'Em formação'}
                  </Badge>
                )}
                {meuPerfil?.telefone && (
                  <span className="text-xs text-slate-500">Tel.: {meuPerfil.telefone}</span>
                )}
                {meuPerfil?.email && (
                  <span className="text-xs text-slate-500">{meuPerfil.email}</span>
                )}
              </div>
            </div>
          </div>
          <Button onClick={() => setModalEdicaoAberto(true)} className="gap-2">
            <Pencil className="w-4 h-4" aria-hidden="true" />
            {meuPerfil ? 'Editar perfil' : 'Criar meu perfil'}
          </Button>
        </CardHeader>
        {meuPerfil?.curriculoResumido && (
          <CardContent>
            <Separator className="mb-4" />
            <p className="text-sm text-slate-600 whitespace-pre-line">
              {meuPerfil.curriculoResumido}
            </p>
          </CardContent>
        )}
        {!meuPerfil && (
          <CardContent>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                Cadastro técnico pendente
              </p>
              <p className="mt-1">
                {isTecnico
                  ? 'Seu usuário tem perfil técnico, mas ainda não existe ficha técnica (nome, função e certificados) vinculada. Preencha agora — sem ela a escalação em obras pode ficar bloqueada.'
                  : 'Sua conta não é do perfil técnico. Somente perfis técnicos (manutenção ou diagnóstico) possuem ficha técnica nesta tela.'}
                {!isTecnico && (isAdmin || isGestor)
                  ? ' Você pode editar/cadastrar mesmo assim para um registro próprio.'
                  : ''}
              </p>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Certificados */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="w-5 h-5 text-[#1D3A7C]" aria-hidden="true" />
            Certificados e habilitações
          </CardTitle>
          <CardDescription>
            Documentos usados na validação de escalação em obra (NR-18, NR-35 e outros).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!meuPerfil || !meuPerfil.certificados || meuPerfil.certificados.length === 0 ? (
            <p className="text-sm text-slate-500">
              Nenhum certificado cadastrado. Use “Editar perfil” para anexar seus certificados em
              PDF.
            </p>
          ) : (
            <ul className="space-y-3">
              {meuPerfil.certificados.map((cert) => {
                const st = statusCertificado(cert)
                return (
                  <li
                    key={cert.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{cert.curso}</p>
                      <p className="text-xs text-slate-500">
                        {[cert.instituicao, cert.cargaHoraria, cert.dataEmissao]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant="outline" className={st.classe}>
                        {st.vencido ? (
                          <ShieldAlert className="w-3 h-3 mr-1" aria-hidden="true" />
                        ) : (
                          <ShieldCheck className="w-3 h-3 mr-1" aria-hidden="true" />
                        )}
                        {st.texto}
                      </Badge>
                      {cert.arquivoUrl && (
                        <a
                          href={cert.arquivoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D3A7C] hover:underline"
                        >
                          Abrir PDF
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Escalações em obras */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Building2 className="w-5 h-5 text-[#1D3A7C]" aria-hidden="true" />
            Minhas escalações em obras
          </CardTitle>
          <CardDescription>
            Onde você está designado, com o status de validação da escalação.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {meusVinculos.length === 0 ? (
            <p className="text-sm text-slate-500">
              Nenhuma escalação registrada até o momento.
              {totalAgenda > 0 ? ` Você tem ${totalAgenda} atendimento(s) na sua agenda.` : ''}
            </p>
          ) : (
            <ul className="space-y-3">
              {meusVinculos.map((v) => {
                const st =
                  rotuloStatusEscalacao[v.statusEscalacao] || rotuloStatusEscalacao.aprovado
                return (
                  <li
                    key={v.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {v.obraNome || 'Obra não informada'}
                        {v.construtoraNome ? ` — ${v.construtoraNome}` : ''}
                      </p>
                      <p className="text-xs text-slate-500">
                        {v.funcaoDesignada || v.tecnico?.funcao || 'Função não informada'} ·{' '}
                        {v.dataInicio}
                        {v.dataFim ? ` a ${v.dataFim}` : ' (vigente)'}
                      </p>
                    </div>
                    <Badge variant="outline" className={st.classe}>
                      {st.texto}
                    </Badge>
                  </li>
                )
              })}
            </ul>
          )}
          {totalAgenda > 0 && meusVinculos.length > 0 && (
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
              {totalAgenda} atendimento(s) na sua agenda.
            </p>
          )}
        </CardContent>
      </Card>

      <ModalTecnicoPerfil
        aberto={modalEdicaoAberto}
        onClose={() => setModalEdicaoAberto(false)}
        onSalvo={handleSalvo}
        tecnico={
          meuPerfil || {
            id: '',
            nomeCompleto: profile?.nome || '',
            funcao: 'operador de grua',
            experienciaTempo: '',
            curriculoResumido: '',
            fotoUrl: '',
            status: 'ativo',
            telefone: '',
            email: userEmail,
            userId: user?.id || null,
            certificados: [],
            createdAt: '',
            updatedAt: '',
          }
        }
      />
    </div>
  )
}
