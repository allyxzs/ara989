import { AVISO, estatisticas, notasDaPalavra, vitalidade, type Acervo } from "./lingua.ts";

export const ACERVO_DEMO: Acervo = {
  lingua: "Nharé (língua fictícia da demo)",
  aviso: AVISO,
  falantesFicticios: 84,
  fatores: {
    "transmissão entre gerações": 0.35,
    "domínios de uso": 0.45,
    "documentação": 0.62,
    "mídia e escola": 0.28,
    "atitude da comunidade": 0.71,
  },
  entradas: [
    ["nharé","rio","substantivo","natureza","nha-re","Nharé tuma.","O rio corre."],
    ["tuma","correr, fluir","verbo","movimento","tu-ma","Nharé tuma.","O rio corre."],
    ["katu","bom, bonito","adjetivo","qualidade","ka-tu","Katu ara.","Dia bonito."],
    ["ara","dia, luz do dia","substantivo","tempo","a-ra","Katu ara.","Dia bonito."],
    ["pytã","vermelho","adjetivo","cor","py-ta","Pytã yvoty.","Flor vermelha."],
    ["yvoty","flor","substantivo","natureza","y-vo-ty","Pytã yvoty.","Flor vermelha."],
    ["mitã","criança","substantivo","família","mi-ta","Mitã nhe'ẽ.","A criança fala."],
    ["nhe'ẽ","falar, palavra","verbo","comunicação","nhe-e","Mitã nhe'ẽ.","A criança fala."],
    ["tuva","pai, ancião","substantivo","família","tu-va","Tuva nhe'ẽ katu.","O ancião fala bem."],
    ["oka","casa, aldeia","substantivo","moradia","o-ka","Oka guasu.","Casa grande."],
    ["guasu","grande","adjetivo","qualidade","gua-su","Oka guasu.","Casa grande."],
    ["mba'e","coisa, objeto","substantivo","objetos","mba-e","Mba'e katu.","Coisa boa."],
    ["jasy","lua","substantivo","tempo","ja-sy","Jasy ara.","Luz da lua."],
    ["yvy","terra, chão","substantivo","natureza","y-vy","Yvy katu.","Terra boa."],
    ["ka'aguy","mata, floresta","substantivo","natureza","ka-a-guy","Ka'aguy guasu.","Mata grande."],
    ["tembi'u","comida","substantivo","alimentação","tem-bi-u","Tembi'u katu.","Comida boa."],
    ["karu","comer","verbo","alimentação","ka-ru","Mitã karu.","A criança come."],
    ["ae","sim, pois é (partícula de concordância)","partícula","comunicação","a-e","Ae, katu.","Sim, é bom."],
  ].map(([palavra, glosa, classe, campo, silabas, exemplo, exemploTraducao]) =>
    ({ palavra, glosa, classe, campo, silabas, exemplo, exemploTraducao })),
};

export function resultadoDemo() {
  return {
    simulacao: true,
    aviso: AVISO,
    lingua: ACERVO_DEMO.lingua,
    falantesFicticios: ACERVO_DEMO.falantesFicticios,
    vitalidade: vitalidade(ACERVO_DEMO),
    estatisticas: estatisticas(ACERVO_DEMO),
    entradas: ACERVO_DEMO.entradas.map((e) => ({ ...e, notas: notasDaPalavra(e) })),
  };
}

export function imprimirDemo(): void {
  const r = resultadoDemo();
  console.log("ARA 989 · Línguas em Extinção — acervo simulado");
  console.log(AVISO);
  console.log(`\nLíngua: ${r.lingua} · falantes fictícios: ${r.falantesFicticios} · referência fixa 2026-12-16`);
  console.log(`Entradas no léxico: ${r.estatisticas.totalEntradas} · campos semânticos: ${r.estatisticas.camposCobertos}`);
  console.log("\nFichas (palavra — glosa [classe/campo]):");
  for (const e of r.entradas) {
    console.log(`  ${e.palavra.padEnd(10)} ${e.glosa} [${e.classe}/${e.campo}] · "${e.exemplo}" = ${e.exemploTraducao}`);
  }
  console.log("\nVitalidade (fatores simulados):");
  for (const f of r.vitalidade.fatores) {
    console.log(`  ${f.nome.padEnd(30)} ${f.valor.toFixed(2).replace(".", ",")} (peso ${f.peso})`);
  }
  console.log(`\n${r.vitalidade.leitura}`);
  console.log("Áudio da página é tom procedural de brinquedo por sílaba — não é gravação nem pronúncia real.");
}
