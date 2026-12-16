.PHONY: run

PORT ?= 8000

run:
	@echo "Servidor rodando em http://localhost:$(PORT)"
	python -m http.server $(PORT)
