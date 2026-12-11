SHELL := /bin/sh

# This project is intentionally a mostly static site.
# Local development and build use small Node scripts instead of a framework
# toolchain. This keeps the workflow repeatable while avoiding unnecessary
# bundler complexity for a static marketing site.

HOST := 127.0.0.1
DEV_PORT := 4173
SERVE_COMMAND ?= npm run serve
PREVIEW_PORT := 4174
PID_FILE := .dev-server.pid
LOG_FILE := .dev-server.log

# A separate terminal can sometimes inspect the listener but cannot signal it.
server_running = [ -s "$(PID_FILE)" ] && { \
	kill -0 "$$(cat "$(PID_FILE)")" 2>/dev/null || \
	lsof -a -p "$$(cat "$(PID_FILE)")" -iTCP:$(DEV_PORT) -sTCP:LISTEN -t >/dev/null 2>&1; }

.PHONY: install start stop status build preview

install:
	@npm install

start:
	@set -e; \
	if $(server_running); then \
		echo "Dev server already running at http://$(HOST):$(DEV_PORT) (pid $$(cat "$(PID_FILE)"))"; \
	else \
		rm -f "$(PID_FILE)"; \
		nohup sh -c 'exec $(SERVE_COMMAND)' > "$(LOG_FILE)" 2>&1 < /dev/null & \
		echo $$! > "$(PID_FILE)"; \
		sleep 2; \
		if $(server_running); then \
			echo "Dev server started at http://$(HOST):$(DEV_PORT)"; \
			echo "Log: $(LOG_FILE)"; \
		else \
			rm -f "$(PID_FILE)"; \
			echo "Failed to start dev server. Check $(LOG_FILE)"; \
			exit 1; \
		fi; \
	fi

stop:
	@set -e; if [ -f "$(PID_FILE)" ]; then \
		PID="$$(cat "$(PID_FILE)")"; \
		if $(server_running); then \
			kill "$$PID"; \
			rm -f "$(PID_FILE)"; \
			echo "Dev server stopped"; \
		else \
			rm -f "$(PID_FILE)"; \
			echo "Removed stale PID file"; \
		fi; \
	else \
		echo "Dev server is not running via make"; \
	fi

status:
	@if $(server_running); then \
		echo "Dev server running at http://$(HOST):$(DEV_PORT) (pid $$(cat "$(PID_FILE)"))"; \
	else \
		echo "Dev server not running"; \
	fi

build:
	@npm run build

preview:
	@npm run preview
