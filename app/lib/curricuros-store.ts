// Mock data store for curriculos
export interface Experiencia {
  empresa: string;
  cargo: string;
  dataInicio: string;
  dataFim: string;
  descricao: string;
}

export interface Formacao {
  instituicao: string;
  curso: string;
  nivel: string;
  anoFormacao: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  experiencias: Experiencia[];
  formacoes: Formacao[];
  habilidades: string[];
  fotoPerfil: string;
  dataCadastro: string;
}

const STORAGE_KEY = "curriculos_data";

export function getCurriculos(): Curriculo[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function salvarCurriculo(curriculo: Omit<Curriculo, "id" | "dataCadastro">) {
  const novoId = Date.now().toString();
  const novoCurriculo: Curriculo = {
    ...curriculo,
    id: novoId,
    dataCadastro: new Date().toLocaleDateString("pt-BR"),
  };

  const curriculos = getCurriculos();
  curriculos.push(novoCurriculo);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(curriculos));

  return novoCurriculo;
}

export function deletarCurriculo(id: string) {
  const curriculos = getCurriculos();
  const filtrado = curriculos.filter((c) => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtrado));
}

export function buscarCurriculos(termo: string): Curriculo[] {
  const curriculos = getCurriculos();
  if (!termo.trim()) return curriculos;

  const termoLower = termo.toLowerCase();
  return curriculos.filter(
    (c) =>
      c.nome.toLowerCase().includes(termoLower) ||
      c.cargoDesejado.toLowerCase().includes(termoLower)
  );
}
