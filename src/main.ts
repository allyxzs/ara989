import { readFileSync, writeFileSync } from "node:fs";
import { buscar, notasDaPalavra, vitalidade, type Acervo } from "./lingua.ts";
import { ACERVO_DEMO, imprimirDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

const VERSAO = "1.0.0";
const AJUDA = `ARA 989 — Línguas em Extinção (gravador do acervo)
Acervo local e SIMULADO de língua fictícia: léxico com fichas, frases,
vitalidade ponderada e tom procedural de brinquedo por sílaba.
Nenhuma comunidade real é representada; sem rede, sem contas.

Uso:
  ./bin/ara989 demo                        acervo fictício completo
  ./bin/ara989 buscar rio                  busca nas fichas da demo
  ./bin/ara989 buscar --acervo exemplo/acervo.json natureza
                                           busca no seu acervo (JSON)
  ./bin/ara989 ouvir nharé                 notas do tom de brinquedo da ficha
  ./bin/ara989 vitalidade                  fatores e grau simulados
  ./bin/ara989 grafico [arquivo]           barras SVG (padrão: stdout)
  ./bin/ara989 serve [--porta N]           gravador web em 127.0.0.1:9890
  ./bin/ara989 --version                   versão
  ./bin/ara989 --help                      esta ajuda

Formato do acervo: veja exemplo/acervo.json.
`;

function main(args: string[]): number {
  const [comando, ...resto] = args;
  try {
    switch (comando) {
      case undefined:
      case "--help":
      case "-h":
      case "help":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "version":
        console.log(`ara989 ${VERSAO}`);
        return 0;
      case "demo":
        imprimirDemo();
        return 0;
      case "buscar": {
        let acervo: Acervo = ACERVO_DEMO;
        const palavras: string[] = [];
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--acervo" && resto[i + 1]) {
            acervo = JSON.parse(readFileSync(resto[i + 1], "utf-8")) as Acervo;
            i++;
          } else {
            palavras.push(resto[i]);
          }
        }
        const termo = palavras.join(" ").trim();
        if (!termo) throw new Error('uso: buscar "termo"');
        const achados = buscar(acervo, termo);
        console.log(`Busca simulada por "${termo}": ${achados.length} ficha(s)`);
        for (const e of achados) {
          console.log(`  ${e.palavra} — ${e.glosa} [${e.classe}/${e.campo}] · "${e.exemplo}" = ${e.exemploTraducao}`);
        }
        return 0;
      }
      case "ouvir": {
        const palavra = resto.join(" ").trim();
        const entrada = ACERVO_DEMO.entradas.find((e) => e.palavra === palavra);
        if (!entrada) throw new Error(`ficha não encontrada: ${palavra || "(vazia)"}`);
        console.log(`Tom procedural de brinquedo de "${entrada.palavra}" (${entrada.glosa}) — não é gravação nem pronúncia:`);
        for (const n of notasDaPalavra(entrada)) {
          console.log(`  ${n.silaba}: ${n.frequenciaHz} Hz por ${n.duracaoMs} ms`);
        }
        return 0;
      }
      case "vitalidade": {
        const v = vitalidade(ACERVO_DEMO);
        for (const f of v.fatores) console.log(`  ${f.nome}: ${f.valor} (peso ${f.peso})`);
        console.log(v.leitura);
        return 0;
      }
      case "grafico": {
        const svg = graficoSvg();
        if (resto[0]) writeFileSync(resto[0], svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        let porta = PORTA_PADRAO;
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--porta" && resto[i + 1]) {
            porta = Number(resto[i + 1]);
            if (!Number.isInteger(porta) || porta <= 0) throw new Error(`porta inválida: ${resto[i + 1]}`);
            i++;
          } else {
            throw new Error(`argumento desconhecido: ${resto[i]}`);
          }
        }
        servir(porta);
        return 0;
      }
      default:
        throw new Error(`comando desconhecido: ${comando} (tente --help)`);
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
