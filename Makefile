.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1813 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1813 demo
grafico:
	./bin/ara1813 grafico > assets/grafico.svg
serve:
	./bin/ara1813 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1813 grafico > /tmp/ara1813-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1813-grafico-check.svg
	./bin/ara1813 demo > /dev/null
	./bin/ara1813 plan exemplo/orcamento.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
