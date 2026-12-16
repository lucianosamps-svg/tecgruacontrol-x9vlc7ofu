/**
 * Links e rotas úteis do tecgruas control
 *
 * O fluxo de orçamento agora é 100% nativo dentro do app (/solicitar-acesso),
 * gerando leads diretos na fila de Solicitações do dashboard sem dependência de ferramenta externa ou iframe.
 */

/**
 * Rota oficial definitiva da ferramenta nativa de orçamento do tecgruas control.
 */
export const ROTA_ORCAMENTO_INTERNA = '/solicitar-acesso'

/**
 * Abre o wizard nativo de orçamento do tecgruas control.
 */
export function abrirFerramentaOrcamento() {
  window.location.assign(ROTA_ORCAMENTO_INTERNA)
}
