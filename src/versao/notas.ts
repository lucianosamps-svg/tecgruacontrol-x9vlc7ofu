/**
 * REGRA PERMANENTE DO DONO DO PRODUTO (tecgruas control):
 * =======================================================
 * A CADA PUBLICAÇÃO / RELEASE DE NOVA VERSÃO:
 * 1. O desenvolvedor DEVE atualizar a constante VERSAO_ATUAL neste arquivo.
 * 2. O desenvolvedor DEVE adicionar as notas da nova versão no topo do array HISTORICO_NOTAS_VERSAO,
 *    descrevendo em português simples O QUE MUDOU para o usuário.
 * 3. Mantenha também sincronizado o arquivo public/version.json e package.json ("version").
 *
 * O aviso de atualização do app consulta este arquivo central e exibe o que foi atualizado
 * para todo usuário que abre o app com uma versão mais recente do que a última que ele já viu.
 */

export interface NotaVersao {
  versao: string
  data: string
  titulo: string
  resumo: string
  mudancas: string[]
}

/**
 * Versão atual publicada do tecgruas control
 */
export const VERSAO_ATUAL = '0.0.257'

/**
 * Histórico de notas de versão em português.
 * A versão mais recente DEVE ficar sempre na primeira posição (índice 0).
 */
export const HISTORICO_NOTAS_VERSAO: NotaVersao[] = [
  {
    versao: VERSAO_ATUAL,
    data: '15/12/2026',
    titulo: 'tecgruas control: a plataforma da sua locadora',
    resumo:
      'Gestão de frota, locação, obras, atendimentos e documentos num lugar só, com o portal do cliente e a marca da sua empresa no app.',
    mudancas: [
      'Frota: equipamentos, modelos e inventário, com ficha e histórico de cada máquina.',
      'Locações: contrato, prazo e relatório de locação por obra.',
      'Obras e clientes: acompanhamento da obra e do que está nela.',
      'Atendimentos: registro do atendimento e relatório.',
      'Documentos e contratos: central com versionamento.',
      'Portal do cliente: o cliente acompanha equipamento, obra, atendimento e documentos.',
      'Marca no portal: o app leva o nome e a identidade da sua empresa.',
    ],
  },
]

/**
 * Nota da versão pedida, ou da atual quando não se informa a versão.
 */
export function obterNotasVersaoAtual(versao?: string): NotaVersao | undefined {
  const alvo = (versao || VERSAO_ATUAL).replace(/^v/i, '').trim()
  return HISTORICO_NOTAS_VERSAO.find((n) => n.versao.replace(/^v/i, '').trim() === alvo)
}
