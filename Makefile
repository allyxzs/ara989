# ARA 989 — Línguas em Extinção
.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara989 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara989 demo

grafico:
	./bin/ara989 grafico assets/grafico.svg

serve:
	./bin/ara989 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara989 grafico /tmp/ara989-grafico-check.svg
	diff assets/grafico.svg /tmp/ara989-grafico-check.svg
	./bin/ara989 demo > /dev/null
	./bin/ara989 buscar --acervo exemplo/acervo.json natureza > /dev/null
	./bin/ara989 ouvir nharé > /dev/null

clean:
	rm -rf node_modules dist
