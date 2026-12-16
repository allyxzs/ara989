import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buscar, estatisticas, notasDaPalavra, normalizar, validar, vitalidade, type Acervo } from "../src/lingua.ts";
import { ACERVO_DEMO, resultadoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo tem 18 fichas rotuladas como fictícias", () => {
  const r = resultadoDemo();
  assert.equal(r.entradas.length, 18);
  assert.equal(r.simulacao, true);
  assert.match(r.aviso, /fictíci/);
  assert.match(r.lingua, /fictícia/);
});

test("vitalidade ponderada bate com os fatores", () => {
  const v = vitalidade(ACERVO_DEMO);
  // .35*.30 + .45*.20 + .62*.20 + .28*.15 + .71*.15 = .4675
  assert.ok(Math.abs(v.pontuacao - 0.468) < 0.0015, String(v.pontuacao));
  assert.match(v.grau, /em perigo \(simulado\)/);
  assert.match(v.leitura, /mídia e escola/);
});

test("busca ignora acento e acha por glosa/campo", () => {
  assert.equal(normalizar("Nharé"), "nhare");
  assert.ok(buscar(ACERVO_DEMO, "rio").some((e) => e.palavra === "nharé"));
  assert.ok(buscar(ACERVO_DEMO, "natureza").length >= 4);
  assert.equal(buscar(ACERVO_DEMO, "xilofone").length, 0);
  assert.throws(() => buscar(ACERVO_DEMO, "  "));
});

test("notas procedurais são determinísticas por sílaba", () => {
  const e = ACERVO_DEMO.entradas[0];
  const a = notasDaPalavra(e);
  assert.deepEqual(a, notasDaPalavra(e));
  assert.deepEqual(a.map((n) => n.silaba), ["nha", "re"]);
  assert.ok(a.every((n) => n.frequenciaHz >= 180 && n.frequenciaHz < 520));
});

test("estatísticas por classe e campo", () => {
  const s = estatisticas(ACERVO_DEMO);
  assert.equal(s.totalEntradas, 18);
  assert.equal(s.porClasse["substantivo"], 11);
  assert.equal(s.porClasse["verbo"], 3);
  assert.ok(s.camposCobertos >= 8);
});

test("validação rejeita duplicada e fator fora da faixa", () => {
  const dup: Acervo = structuredClone(ACERVO_DEMO);
  dup.entradas.push({ ...dup.entradas[0] });
  assert.throws(() => validar(dup), /duplicada/);
  const ruim: Acervo = structuredClone(ACERVO_DEMO);
  ruim.fatores["documentação"] = 2;
  assert.throws(() => validar(ruim), /fora de 0\.\.1/);
});

test("acervo de exemplo em JSON é válido e igual à demo", () => {
  const acervo = JSON.parse(readFileSync("exemplo/acervo.json", "utf-8")) as Acervo;
  validar(acervo);
  assert.equal(acervo.entradas.length, ACERVO_DEMO.entradas.length);
  assert.equal(vitalidade(acervo).pontuacao, vitalidade(ACERVO_DEMO).pontuacao);
});

test("gráfico determinístico e rotulado", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /simulado/);
  assert.match(graficoSvg(), /transmissão entre gerações/);
});
