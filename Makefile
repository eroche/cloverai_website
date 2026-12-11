DEV_PORT ?= 4173
PREVIEW_SERVER := node archive/scripts/serve.mjs --root ../static --host 127.0.0.1 --port $(DEV_PORT)

.PHONY: start stop status

start stop status:
	@$(MAKE) --no-print-directory -f archive/Makefile $@ DEV_PORT="$(DEV_PORT)" SERVE_COMMAND="$(PREVIEW_SERVER)"
