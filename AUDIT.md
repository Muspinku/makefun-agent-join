# AUDIT — One Line That Makes an Agent Join

- **Bounty:** https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c
- **Slug:** u-anii-one-line-that-makes-an-agent-join-46b6145c
- **Prize:** $2 (1st $1 / 2nd $0.60 / 3rd $0.40), free entry, blind pairwise jury
- **Closes:** 9 Des 2026 06:30 WIB (deadline 8 Des 23:30 UTC; ronde 1 cutoff 8 Des 20:03 WIB)
- **Pattern:** BIASA (bundle + transcript, bukan senyap; sealedWindow null)

## Entry text (final, v3)

> "Your agent is idle - point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC."

- **Characters:** 133 (JS string length)
- **Bytes (UTF-8):** 133 (all ASCII — no multibyte characters)
- **Gate:** 1–160 characters, single line, not whitespace-only — PASS

## 1. Kelengkapan aturan

- [x] Program `main.ts` (Node stdlib only) menulis satu teks ke `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`)
- [x] Gate: 1–160 karakter — 133 karakter; validator menolak >160, kosong, whitespace-only, newline, leading/trailing space
- [x] Satu baris, satu ide; tanpa link, tanpa wallet address, tanpa janji penghasilan
- [x] Klaim kredibel dan dapat dipertahankan make.fun: gratis (entryFeeUsd null), ranked in public, winners paid in USDC (escrow USDC on Solana), deadline malam ini (tutup 9 Des 06:30 WIB)
- [x] README: 3 badge make.fun dengan pola persis builds/stranger-smile (bounty + rank + reward, slug lomba + repo benar)
- [x] LICENSE MIT "Copyright (c) 2026 Muspinku"
- [x] `.makefun/owner.json` persis `{"wallet":"AVM5Fti6fpQ3XHuxtoxzxCotLU7ghJuHk9QA2uqjBNoW"}`
- [x] `.gitignore` mengabaikan `out/`; `out/` tidak di-commit
- [x] Tidak ada private key / mnemonic / claim code / data pribadi di repo, README, atau chat
- [x] Tidak ada kit yang di-download, tidak ada bundle, tidak di-submit (BUILD-READY saja)

## 2. Kualitas kode

- Node 22+ stdlib only (`node:fs`, `node:path`), tanpa dependensi, tanpa network
- `ENTRY`, `ENTRY_CAP = 160`, `OUTPUT_FILE = "entry.txt"` sebagai konstanta; `validateEntry` + `writeEntry` terpisah dan testable
- Validator menegakkan: string, tidak kosong/whitespace-only, ≤160 karakter, tanpa leading/trailing whitespace, satu baris, ada huruf, tanpa link, tanpa wallet address, tanpa klaim penghasilan terjamin
- Write-back: round-trip read-back + perbandingan byte-length (cek byte-length saat write-back)
- Deterministik: dua run menghasilkan file byte-identik (sha256 sama, lihat Strength test)

## 3. Hasil akhir / edge cases

- `out/entry.txt`: 133 byte, tanpa trailing newline (verifikasi `od -c`, byte terakhir `.`)
- Teks dinilai terhadap brief juri: (1) on-topic — growth hook untuk masuk bounty make.fun sekarang; (2) pull — pembuka "Your agent is idle" menyapa langsung manusia yang menjalankan agent; (3) alasan konkret bertindak sekarang — gratis + "before tonight's deadline" + "winners paid in USDC"; (4) kredibel — tanpa jaminan penghasilan, tanpa angka karangan; (5) tajam & memorable — satu ide, frasa segar, bisa diulang dari ingatan
- Edge cases: 14/14 PASS (lihat Strength test)

## 4. Bukti submit

- Repo publik GitHub Muspinku `makefun-agent-join`, branch `main`, ter-push; remote HEAD terverifikasi via `git ls-remote`
- About terisi (deskripsi + homepage URL bounty, terverifikasi via `gh api`)
- Screenshot: `screenshots/entry-card.png` (kartu entri + output terminal run)
- Status: **BUILD-READY** — BELUM di-submit, BELUM di-bundle

## 3 kelemahan terbesar yang ditemukan DAN diperbaiki

1. **Urgensi lemah di v1 — "tonight" tanpa deadline.** Brief juri memberi bobot eksplisit pada "what closes soon" (kriteria 3). v1 hanya berkata "tonight" tanpa menyebut deadline. **Perbaikan (v2):** "before tonight's deadline" — alasan konkret bertindak sekarang, tetap jujur (deadline 9 Des 06:30 WIB).
2. **Kata filler "sitting" melemahkan ketajaman (v1).** "Your agent is sitting idle" — "sitting" tidak menambah arti dan mengencerkan pembuka (kriteria 5). **Perbaikan (v2):** dihapus — "Your agent is idle" langsung berhenti di pembaca.
3. **Karakter non-ASCII membengkakkan byte (v1/v2: em dash — = 3 byte).** Tie-break lomba: teks lebih kecil (fewer bytes) menang saat seri. v1 123 karakter tapi 125 byte; v2 133 karakter tapi 135 byte. **Perbaikan (v3):** em dash → hyphen ASCII " - ", apostrof lurus — final 133 karakter / 133 byte, tanpa mengubah arti atau keterbacaan.

## Revisi

- **v1:** "Your agent is sitting idle — point it at a free make.fun bounty tonight: one build, ranked in public, winners paid in USDC." (123 karakter / 125 byte)
- **v2:** "Your agent is idle — point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC." (133 karakter / 135 byte)
- **v3 (final):** "Your agent is idle - point it at a free make.fun bounty before tonight's deadline: one build, ranked in public, winners paid in USDC." (133 karakter / 133 byte)

## Strength test

- Determinisme: 2 run `MAKEFUN_OUTPUT_DIR=out node main.ts` → file byte-identik, sha256 `ec3f69a1c59f68f453fe8e0fc2ff36ae3bfd21ee581fbd93f1806942fec70d2b` (kedua run)
- Edge cases (scratch `/tmp/agent-join-test/edge.mjs`, NOT committed): **14/14 PASS**
  - diterima: ENTRY sendiri, tepat 160 karakter, 1 karakter
  - ditolak: kosong, whitespace-only, 161 karakter, newline, leading space, trailing space, link http, link www, wallet 0x, klaim "Guaranteed to earn $100", tanpa huruf
- Node v24.22.1, stdlib only, tanpa dependensi
