# 🎙️ ARA 989 · Línguas em Extinção

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> **Idiomas raros documentados e revitalizados** — um gravador de rolo antigo e fichas de palavras sobre a mesa.

Acervo **local, simulado e rotulado** de uma língua fictícia ("Nharé", inventada para a demo): 18 fichas de léxico com glosa, classe, campo semântico, sílabas e frase de exemplo; **vitalidade ponderada** por fatores simulados; busca sem acento; e um **tom procedural de brinquedo** por sílaba ao apertar o play. Nenhuma comunidade real é representada.

![print do gravador](assets/print.png)

## O que faz

- **Fichas do acervo**: palavra, glosa, classe, campo, exemplo e tradução — na CLI e na página do gravador.
- **Vitalidade simulada**: transmissão entre gerações, domínios de uso, documentação, mídia/escola e atitude, com pesos explícitos e grau rotulado.
- **Busca** por palavra, glosa ou campo, ignorando acentos (`rio`, `natureza`, `nhare`).
- **Ouvir a ficha**: cada sílaba vira um tom determinístico (WebAudio na página; frequências na CLI). É sinal sonoro da ficha — **não é gravação nem pronúncia real**.

## Demo conferida

```text
ARA 989 · Línguas em Extinção — acervo simulado
SIMULAÇÃO rotulada: língua, palavras e falantes são fictícios. Línguas reais pertencem às suas comunidades; documentar exige consentimento, protagonismo e retorno para elas.

Língua: Nharé (língua fictícia da demo) · falantes fictícios: 84 · referência fixa 2026-12-16
Entradas no léxico: 18 · campos semânticos: 10

Fichas (palavra — glosa [classe/campo]):
  nharé      rio [substantivo/natureza] · "Nharé tuma." = O rio corre.
  tuma       correr, fluir [verbo/movimento] · "Nharé tuma." = O rio corre.
  katu       bom, bonito [adjetivo/qualidade] · "Katu ara." = Dia bonito.
  ara        dia, luz do dia [substantivo/tempo] · "Katu ara." = Dia bonito.
  pytã       vermelho [adjetivo/cor] · "Pytã yvoty." = Flor vermelha.
  yvoty      flor [substantivo/natureza] · "Pytã yvoty." = Flor vermelha.
  mitã       criança [substantivo/família] · "Mitã nhe'ẽ." = A criança fala.
  nhe'ẽ      falar, palavra [verbo/comunicação] · "Mitã nhe'ẽ." = A criança fala.
  tuva       pai, ancião [substantivo/família] · "Tuva nhe'ẽ katu." = O ancião fala bem.
  oka        casa, aldeia [substantivo/moradia] · "Oka guasu." = Casa grande.
  guasu      grande [adjetivo/qualidade] · "Oka guasu." = Casa grande.
  mba'e      coisa, objeto [substantivo/objetos] · "Mba'e katu." = Coisa boa.
  jasy       lua [substantivo/tempo] · "Jasy ara." = Luz da lua.
  yvy        terra, chão [substantivo/natureza] · "Yvy katu." = Terra boa.
  ka'aguy    mata, floresta [substantivo/natureza] · "Ka'aguy guasu." = Mata grande.
  tembi'u    comida [substantivo/alimentação] · "Tembi'u katu." = Comida boa.
  karu       comer [verbo/alimentação] · "Mitã karu." = A criança come.
  ae         sim, pois é (partícula de concordância) [partícula/comunicação] · "Ae, katu." = Sim, é bom.

Vitalidade (fatores simulados):
  transmissão entre gerações     0,35 (peso 0.3)
  domínios de uso                0,45 (peso 0.2)
  documentação                   0,62 (peso 0.2)
  mídia e escola                 0,28 (peso 0.15)
  atitude da comunidade          0,71 (peso 0.15)

Vitalidade simulada 0,467 — em perigo (simulado). Fator mais fraco: mídia e escola (0,28); é aí que um plano de revitalização fictício começaria, sempre liderado pela comunidade.
Áudio da página é tom procedural de brinquedo por sílaba — não é gravação nem pronúncia real.
```

![gráfico de vitalidade](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22+ (type stripping nativo). Zero dependências, sem build.

```sh
./bin/ara989 demo                                      # acervo fictício completo
./bin/ara989 buscar rio                                # busca nas fichas
./bin/ara989 buscar --acervo exemplo/acervo.json natureza
./bin/ara989 ouvir nharé                               # notas do tom de brinquedo
./bin/ara989 vitalidade                                # fatores e grau simulados
./bin/ara989 grafico assets/grafico.svg
./bin/ara989 serve                                     # http://127.0.0.1:9890/
make check                                             # testes + gráfico + comandos
```

## API local

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara989","porta":9890,...}` |
| `GET /api/demo` | acervo, vitalidade, estatísticas e notas por ficha |
| `POST /api/buscar` | `{"termo":"rio"}` → fichas encontradas |

## Testes

```sh
node --test tests/*.test.ts   # núcleo, vitalidade, busca, notas, gráfico e servidor
```

## Privacidade, respeito e limites honestos

- Roda só em `127.0.0.1`, sem rede externa, contas ou telemetria.
- **Simulação rotulada**: língua, palavras, falantes e fatores são fictícios; o grau de vitalidade é um modelo de brinquedo, não avaliação de língua alguma.
- Línguas reais pertencem às suas comunidades: documentar e revitalizar exige **consentimento, protagonismo e retorno** para elas — nunca extração. Este agente demonstra método, não substitui esse trabalho.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
