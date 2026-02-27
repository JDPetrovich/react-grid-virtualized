# 📦 react-grid-virtualized

Grid virtualizada de alto desempenho construída com `react-virtualized`. Oferece ordenação, busca, paginação e tipos de coluna customizáveis, com uma API simples e flexível.

## ✨ Funcionalidades

- ⚡ Virtualização para lidar com grandes volumes de dados
- 🔍 Busca global por todas as colunas
- ↕️ Ordenação por coluna (clique no cabeçalho)
- 📄 Paginação integrada
- 🎨 Tipos de coluna pré-definidos: `texto`, `boolean`, `data`, `moeda`
- 🧩 Extensível: crie seus próprios tipos de coluna
- 🎯 Cálculo automático de largura das colunas baseado no conteúdo
- 💅 Estilizada com Tailwind CSS (necessário no projeto consumidor)

## 📋 Pré-requisitos

- React 16.8+
- react-dom 16.8+
- react-virtualized 9.x
- Tailwind CSS (se quiser aproveitar a estilização padrão; caso contrário, sobrescreva com `className`)

## 🚀 Instalação

Como o repositório é público, instale diretamente do GitHub:

```bash
npm install git+https://github.com/JDPetrovich/react-grid-virtualized
```

## 📖 Uso básico

```jsx
import React from 'react';
import {
  Grid,
  GridHeader,
  GridTitle,
  GridAction,
  GridBusca,
  GridContent,
  GridContentHeader,
  GridContentBody,
  GridFooter,
  GridTotal,
  GridPagination,
  GridPaginationPrevious,
  GridPaginationPage,
  GridPaginationNext,
} from 'react-grid-virtualized';

function App() {
  const colunas = [
    { titulo: 'Nome', campo: 'nome' },
    { titulo: 'Idade', campo: 'idade' },
    { titulo: 'Ativo', campo: 'ativo', tipo: 'boolean' },
    { titulo: 'Data', campo: 'data', tipo: 'data' },
    { titulo: 'Valor', campo: 'valor', tipo: 'moeda' },
  ];

  const dados = [
    { nome: 'João', idade: 30, ativo: true, data: '2024-01-15', valor: 150.5 },
    { nome: 'Maria', idade: 25, ativo: false, data: '2024-02-20', valor: 89.9 },
    // ... mais dados
  ];

  return (
    // ⚠️ Container obrigatório: altura definida e flex column
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Grid
        dados={dados}
        colunas={colunas}
        linhasPorPagina={10}
        alturaLinha={45}
      >
        <GridHeader>
          <GridTitle>Lista de Pessoas</GridTitle>
          <GridAction>
            <GridBusca />
          </GridAction>
        </GridHeader>

        <GridContent>
          <GridContentHeader />
          <GridContentBody />
        </GridContent>

        <GridFooter>
          <GridTotal />
          <GridPagination>
            <GridPaginationPrevious />
            <GridPaginationPage />
            <GridPaginationNext />
          </GridPagination>
        </GridFooter>
      </Grid>
    </div>
  );
}

export default App;
```

## ⚙️ Parâmetros do componente `<Grid>`

| Prop | Tipo | Obrigatório | Padrão | Descrição |
|------|------|-------------|--------|-----------|
| `dados` | `any[]` | ✅ | – | Array de objetos a serem exibidos. |
| `colunas` | `IColuna[]` | ✅ | – | Definição das colunas (veja tabela abaixo). |
| `linhasPorPagina` | `number` | ❌ | `100` | Quantidade de linhas por página. |
| `alturaLinha` | `number` | ❌ | `44` | Altura de cada linha (em pixels). |
| `fontSize` | `number` | ❌ | `14` | Tamanho da fonte no corpo da grid. |
| `headerFontSize` | `number` | ❌ | `16` | Tamanho da fonte no cabeçalho. |
| `larguraMaxima` | `number \| string` | ❌ | `'1200px'` | Largura máxima do container (ex: `'100%'` ou `800`). |

### 📌 Interface `IColuna`

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|-----------|
| `titulo` | `string` | ✅ | Texto exibido no cabeçalho. |
| `campo` | `string` | ✅ | Nome da propriedade no objeto de dados. |
| `tipo` | `string` | ❌ | Tipo de formatação: `texto`, `boolean`, `data`, `moeda`. Padrão: `'texto'`. |
| `descricao` | `string` | ❌ | Texto adicional (usado como `title`). |
| `largura` | `number` | ❌ | Largura fixa da coluna (em pixels). Se não informado, calcula automaticamente. |
| `ordenavel` | `boolean` | ❌ | Se `false`, desabilita ordenação na coluna. Padrão: `true`. |

## 🧱 Componentes filhos

### Cabeçalho (`GridHeader`)
- `GridTitle`: título da grid.
- `GridAction`: área para ações (ex: botões).
- `GridBusca`: campo de busca global.

### Corpo virtualizado (`GridContent`)
- `GridContentHeader`: linha de cabeçalho das colunas (sincronizada com o scroll horizontal).
- `GridContentBody`: área de rolagem com as linhas.

### Rodapé (`GridFooter`)
- `GridTotal`: exibe o total de registros.
- `GridPagination`: container dos botões de paginação.
  - `GridPaginationPrevious`
  - `GridPaginationPage`
  - `GridPaginationNext`

### Botão auxiliar
- `GridButton`: componente de botão estilizado (usado internamente, mas exportado para reuso).

---

## 📐 Requisito de layout

O componente `Grid` e seus filhos utilizam `flex-1` para ocupar o espaço restante. Portanto, o **elemento pai deve ter:**

1. **Altura definida** – pode ser `height: 100vh`, `height: 600px`, etc.
2. **`display: flex` e `flex-direction: column`** – para que o `flex-1` funcione corretamente.

Exemplo com CSS inline:
```jsx
<div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
  <Grid ... />
</div>
```

Exemplo com Tailwind CSS:
```jsx
<div className="h-screen flex flex-col">
  <Grid ... />
</div>
```

## 🎨 Estilização
A lib utiliza classes do Tailwind CSS. Para que a aparência padrão funcione, o projeto consumidor deve ter o Tailwind configurado. Caso contrário, você pode sobrescrever os estilos usando as props className e style disponíveis em todos os componentes.

## 🔧 Tipos de coluna customizados
Você pode registrar seus próprios tipos de coluna usando a função definirTipoColuna:

```jsx
import { definirTipoColuna } from 'react-grid-virtualizada';

definirTipoColuna('cpf', {
  format: (valor) => {
    // formata o valor para exibição
    return valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  },
  className: 'text-right font-mono',
  truncate: false,
  // render: opcional – para componentes customizados
});
```

## 📄 Licença

MIT © João Petrovich.