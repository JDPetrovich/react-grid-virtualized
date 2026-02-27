
import { definirTipoColuna } from "./tipo-coluna";
import { colunaTexto } from "./coluna-texto";
import { colunaBoolean } from "./coluna-boolean";
import { colunaData } from "./coluna-data";
import { colunaMoeda } from "./coluna-moeda";

definirTipoColuna("texto", colunaTexto);
definirTipoColuna("boolean", colunaBoolean);
definirTipoColuna("data", colunaData);
definirTipoColuna("moeda", colunaMoeda);