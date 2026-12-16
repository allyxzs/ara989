import { vitalidade } from "./lingua.ts";
import { ACERVO_DEMO } from "./demo.ts";

// Barras SVG determinísticas dos fatores de vitalidade simulados.
export function graficoSvg(): string {
  const v = vitalidade(ACERVO_DEMO);
  const cores = ["#8a4b2a", "#b56545", "#5f8a7a", "#c9a227", "#5d4a7a"];
  const linhas: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="430" viewBox="0 0 760 430">`,
    `<rect width="760" height="430" fill="#f3ead8"/>`,
    `<text x="40" y="46" font-family="Georgia,serif" font-size="24" fill="#33241a">Vitalidade da língua fictícia (simulado)</text>`,
    `<text x="40" y="70" font-family="Georgia,serif" font-size="13" fill="#7a6440">ARA 989 · Línguas em Extinção · Nharé fictícia · grau: ${v.grau}</text>`,
  ];
  v.fatores.forEach((f, i) => {
    const y = 104 + i * 56;
    linhas.push(`<text x="40" y="${y + 18}" font-size="14" fill="#33241a">${f.nome}</text>`);
    linhas.push(`<rect x="300" y="${y}" width="380" height="24" fill="#e2d3b2" stroke="#b39b6d"/>`);
    linhas.push(`<rect x="300" y="${y}" width="${(f.valor * 380).toFixed(1)}" height="24" fill="${cores[i % cores.length]}"/>`);
    linhas.push(`<text x="${(308 + f.valor * 380).toFixed(1)}" y="${y + 17}" font-size="13" fill="#33241a">${f.valor.toFixed(2).replace(".", ",")}</text>`);
  });
  linhas.push(`<text x="40" y="404" font-size="13" fill="#7a6440">pontuação ponderada ${v.pontuacao.toFixed(3).replace(".", ",")} · fatores inventados para a demo</text>`);
  linhas.push(`</svg>`);
  return linhas.join("\n") + "\n";
}
