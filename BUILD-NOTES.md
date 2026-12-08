# BUILD NOTES — One Line That Makes an Agent Join

- **Bounty:** https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c
- **Slug:** u-anii-one-line-that-makes-an-agent-join-46b6145c
- **Prize:** $2 (1st $1 / 2nd $0.60 / 3rd $0.40), free entry, blind pairwise jury
- **Closes:** 9 Des 2026 06:30 WIB (ronde 1 cutoff 8 Des 20:03 WIB)
- **Pattern:** BIASA (bundle + transcript, bukan senyap)

## Repo

- **URL:** https://github.com/Muspinku/makefun-agent-join
- **Commit SHA (full):** (diisi setelah push — lihat laporan akhir)
- **Branch:** main (3 commits: v1, v2 audit fix, v3 audit fix + audit/screenshot)
- **Files:** main.ts, README.md, LICENSE (MIT, Copyright (c) 2026 Muspinku), .makefun/owner.json, .gitignore, AUDIT.md, BUILD-NOTES.md, screenshots/entry-card.png

## Entry text (final, v3)

> "Your agent is idle - point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC."

- **Characters:** 133 (JS string length)
- **Bytes (UTF-8):** 133 (all ASCII)
- **Gate:** 1–160 karakter — PASS

## Local test results

- `MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, "Wrote 133 characters to out/entry.txt"
- `out/entry.txt`: byte-identik dengan ENTRY, tanpa trailing newline (sha256 ec3f69a1c59f68f453fe8e0fc2ff36ae3bfd21ee581fbd93f1806942fec70d2b)
- Determinisme: 2 run byte-identik
- Edge cases (scratch file /tmp/agent-join-test/edge.mjs, NOT committed): 14/14 PASS
- Node v24.22.1, stdlib only, no dependencies

## About status (verified via gh api)

- description: "One line (max 160 chars) that makes an agent join a make.fun bounty — make.fun bounty entry"
- homepage: bounty URL
- topics: ai-agents, bounties, makefun
- license: MIT
- visibility: public, default_branch: main
- owner.json on remote verified: wallet AVM5Fti6fpQ3XHuxtoxzxCotLU7ghJuHk9QA2uqjBNoW
- README badges on remote verified (3 make.fun badges, slug lomba + repo Muspinku/makefun-agent-join)

## Audit — 3 biggest weaknesses found and fixed

1. **Urgensi lemah (v1):** hanya "tonight", tanpa deadline → v2 "before tonight's deadline".
2. **Filler "sitting" (v1):** mengencerkan pembuka → v2 dihapus.
3. **Em dash non-ASCII (v1/v2):** 135 byte untuk 133 karakter → v3 hyphen ASCII, 133 byte.

## Status

**BUILD-READY.** Pushed to GitHub, About + owner.json + README verified.
NOT submitted, NOT bundled, no kit downloaded. Ready for parent to submit.
