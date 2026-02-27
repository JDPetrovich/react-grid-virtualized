// ========== COMPONENTES PRINCIPAIS ==========
// O componente raiz que fornece o contexto
export { Grid } from './lib/grid';
// Botão auxiliar (usado na paginação, pode ser útil)
export { GridButton } from './lib/grid';
// Hook para acessar o contexto da grid (para componentes customizados)
export { useGrid } from './lib/grid';

// Componentes de cabeçalho (busca, título, ações)
export {
  GridHeader,
  GridTitle,
  GridAction,
  GridBusca
} from './lib/grid-header';

// Componentes de rodapé (paginação, total)
export {
  GridFooter,
  GridTotal,
  GridPagination,
  GridPaginationPrevious,
  GridPaginationNext,
  GridPaginationPage
} from './lib/grid-footer';

// Componentes da área virtualizada (conteúdo da grid)
export {
  GridContent,
  GridContentHeader,
  GridContentBody
} from './lib/grid-virtualizer';

// ========== INTERFACES (para TypeScript) ==========
export type { IColuna } from './interfaces/coluna.interface';
export type { IParametros } from './interfaces/parametros.interface';
export type { IGridRetorno } from './interfaces/grid-retorno.interface';
export type { IOrdenacao } from './interfaces/ordenacao.interface';
export type { ITipoColuna } from './interfaces/tipo-coluna.interface';

// ========== SISTEMA DE TIPOS DE COLUNA ==========
// Funções para registrar e consultar tipos de coluna
export {
  definirTipoColuna,
  pegarTipoColuna,
  tipoColunaExiste
} from './tipo-coluna/tipo-coluna';

// Importa e registra os tipos padrão (texto, boolean, data, moeda)
// Isso acontece automaticamente quando a lib é carregada
import './tipo-coluna/definir-tipos-padrao';