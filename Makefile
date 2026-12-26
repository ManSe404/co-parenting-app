# One command per verb. The work is in the npm scripts (package.json); these targets name them the
# same way as in the owner's other repositories and add the project notebook.
.DEFAULT_GOAL := help

.PHONY: help install dev lint typecheck test build smoke test-db check docs docs-check

help: ## List all targets.
	@awk 'BEGIN {FS = ":.*##"} /^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

install: ## Install dependencies, exactly as locked.
	npm ci

dev: ## Run the demo on port 8040.
	npm run dev

lint: ## ESLint with the Svelte and Astro plugins (eslint.config.js).
	npm run lint

typecheck: ## Types and compiler warnings (astro check, svelte-check, no warnings).
	npm run check

test: ## The app's rules (Vitest).
	npm test

build: ## The static site in dist/.
	npm run build

smoke: ## The demo in headless Chrome; needs the app on port 8040 (npm run dev or preview).
	npm run smoke

test-db: ## The database's rules (pgTAP) and the generated types; needs npm run baza.
	npm run test:baza
	npm run types:baza:check

# --- The project notebook (docs_page.py from claude-role-skills) ---
# docs/index.html is drawn from the Markdown and the YAML headers under docs/ by one generator at a pinned
# commit, fetched into the cache, never copied into this repository and never edited. A newer generator is
# this one line. Both targets need the network once per revision and Python 3.11 or newer.
DOCS_PAGE_REV ?= aee1dd8f999f14fbd4f8e1a9a325a294bccb8b72
DOCS_PAGE_URL := https://codeload.github.com/ManSe404/claude-role-skills/tar.gz/$(DOCS_PAGE_REV)
DOCS_PAGE := $(or $(XDG_CACHE_HOME),$(HOME)/.cache)/claude-role-skills/docs-page/$(DOCS_PAGE_REV)

$(DOCS_PAGE)/shared/docs_page.py:
	@rm -rf $(DOCS_PAGE).part && mkdir -p $(DOCS_PAGE).part
	curl -fsSL --max-time 60 $(DOCS_PAGE_URL) | tar -xz -C $(DOCS_PAGE).part --strip-components=1 \
		--wildcards '*/shared' '*/plugins/software-engineering/.claude-plugin/plugin.json'
	@rm -rf $(DOCS_PAGE) && mv $(DOCS_PAGE).part $(DOCS_PAGE)

docs: $(DOCS_PAGE)/shared/docs_page.py ## Rebuild docs/index.html, the project notebook.
	python3 $(DOCS_PAGE)/shared/docs_page.py .

docs-check: $(DOCS_PAGE)/shared/docs_page.py ## Fail on a notebook error, or when docs/ changed after docs/index.html was built.
	python3 $(DOCS_PAGE)/shared/docs_page.py check .
	python3 $(DOCS_PAGE)/shared/docs_page.py . --check

check: lint typecheck test build docs-check ## What must pass before work is done; CI adds the smoke test and test-db.
