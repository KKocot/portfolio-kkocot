# CLAUDE.md

Ten plik dodaje tylko lokalny kontekst projektu `portfolio-v3`. Globalne zasady, thin-pointer i runtime-wide conventions pozostaja w nadrzednym `CLAUDE.md`.

## Lokalizacja

`projects/websites/portfolio-v3/`

## Knowledge Base API

Centralna baza wiedzy: `https://claude.bard-dev.com`

Kanal glowny: MCP tools `mcp__knowledge-base__*`. Kanal zapasowy: wrapper `~/.claude/bin/kb-curl` (host zaszyty, klucz z Keychain).

```bash
# Kontekst tego projektu
~/.claude/bin/kb-curl GET "/projects?search=portfolio-v3"

# Stack technologiczny
~/.claude/bin/kb-curl GET "/tech-stack?limit=100"

# Wzorce i konwencje
~/.claude/bin/kb-curl GET "/patterns?category=conventions"

# Decyzje architektoniczne
~/.claude/bin/kb-curl GET "/decisions"

# Kontekst agenta
~/.claude/bin/kb-curl GET "/agent-contexts/by-name/AGENT_NAME/relevant-patterns"
```

## Komendy

```bash
npm install
npm run dev
npm run build
npm run preview
```
