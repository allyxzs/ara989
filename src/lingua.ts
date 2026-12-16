// ARA 989 · Línguas em Extinção — acervo SIMULADO e rotulado.
// A língua "Nharé" e todas as palavras/falantes são fictícios, inventados
// para demonstrar o método. Nenhuma comunidade real é representada aqui;
// documentação de línguas reais só com consentimento e protagonismo delas.

export interface Entrada {
  palavra: string;
  glosa: string;          // tradução livre em português
  classe: string;         // substantivo | verbo | adjetivo | partícula
  campo: string;          // campo semântico
  silabas: string;        // ex.: "nha-re"
  exemplo: string;        // frase fictícia
  exemploTraducao: string;
}

export interface Acervo {
  lingua: string;
  aviso: string;
  falantesFicticios: number;
  fatores: Record<string, number>; // 0..1, todos simulados
  entradas: Entrada[];
}

export const AVISO =
  "SIMULAÇÃO rotulada: língua, palavras e falantes são fictícios. Línguas reais pertencem às suas comunidades; documentar exige consentimento, protagonismo e retorno para elas.";

const PESOS: Record<string, number> = {
  "transmissão entre gerações": 0.30,
  "domínios de uso": 0.20,
  "documentação": 0.20,
  "mídia e escola": 0.15,
  "atitude da comunidade": 0.15,
};

export function normalizar(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function validar(acervo: Acervo): void {
  if (!acervo || !Array.isArray(acervo.entradas) || acervo.entradas.length === 0) {
    throw new Error("acervo sem entradas");
  }
  const vistas = new Set<string>();
  for (const e of acervo.entradas) {
    if (!e.palavra?.trim() || !e.glosa?.trim() || !e.silabas?.trim()) {
      throw new Error("entrada sem palavra, glosa ou sílabas");
    }
    const chave = normalizar(e.palavra);
    if (vistas.has(chave)) throw new Error(`palavra duplicada: ${e.palavra}`);
    vistas.add(chave);
  }
  for (const [nome, valor] of Object.entries(acervo.fatores ?? {})) {
    if (typeof valor !== "number" || valor < 0 || valor > 1) {
      throw new Error(`fator fora de 0..1: ${nome}`);
    }
  }
}

export interface Vitalidade {
  pontuacao: number; // 0..1 simulado
  grau: string;
  fatores: { nome: string; valor: number; peso: number }[];
  leitura: string;
}

export function vitalidade(acervo: Acervo): Vitalidade {
  validar(acervo);
  const fatores = Object.entries(PESOS).map(([nome, peso]) => ({
    nome, peso, valor: acervo.fatores[nome] ?? 0,
  }));
  const pontuacao = fatores.reduce((s, f) => s + f.valor * f.peso, 0);
  const grau =
    pontuacao >= 0.75 ? "estável (simulado)" :
    pontuacao >= 0.55 ? "vulnerável (simulado)" :
    pontuacao >= 0.35 ? "em perigo (simulado)" :
    pontuacao >= 0.18 ? "severamente em perigo (simulado)" :
    "crítica (simulado)";
  const maisFraco = [...fatores].sort((a, b) => a.valor - b.valor)[0];
  return {
    pontuacao: Math.round(pontuacao * 1000) / 1000,
    grau,
    fatores,
    leitura: `Vitalidade simulada ${pontuacao.toFixed(3).replace(".", ",")} — ${grau}. ` +
      `Fator mais fraco: ${maisFraco.nome} (${maisFraco.valor.toFixed(2).replace(".", ",")}); ` +
      `é aí que um plano de revitalização fictício começaria, sempre liderado pela comunidade.`,
  };
}

export function buscar(acervo: Acervo, termo: string): Entrada[] {
  validar(acervo);
  const t = normalizar(termo.trim());
  if (!t) throw new Error("termo de busca vazio");
  return acervo.entradas.filter((e) =>
    [e.palavra, e.glosa, e.classe, e.campo, e.exemplo]
      .some((campo) => normalizar(campo).includes(t)));
}

export interface Nota { silaba: string; frequenciaHz: number; duracaoMs: number }

// Áudio procedural de BRINQUEDO: cada sílaba vira um tom determinístico.
// Não é gravação, não é pronúncia real — é só um sinal sonoro da ficha.
export function notasDaPalavra(entrada: Entrada): Nota[] {
  return entrada.silabas.split("-").filter(Boolean).map((silaba) => {
    let h = 0;
    for (const c of silaba) h = (h * 31 + c.codePointAt(0)!) % 997;
    return {
      silaba,
      frequenciaHz: 180 + (h % 340),
      duracaoMs: 160 + (h % 5) * 40,
    };
  });
}

export function estatisticas(acervo: Acervo) {
  validar(acervo);
  const porClasse: Record<string, number> = {};
  const porCampo: Record<string, number> = {};
  for (const e of acervo.entradas) {
    porClasse[e.classe] = (porClasse[e.classe] ?? 0) + 1;
    porCampo[e.campo] = (porCampo[e.campo] ?? 0) + 1;
  }
  return {
    totalEntradas: acervo.entradas.length,
    porClasse,
    porCampo,
    camposCobertos: Object.keys(porCampo).length,
  };
}
