# Cell Division — IB DP Biology (2025) Sitcom Bible

## Show Premise
**Cell Division** is a mockumentary comedy set in **IB Bio Lab B1** (IB Diploma Biology Lab (2025 First Assessment: Themes A–D SL/HL), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Biology (2025)** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `nina` | NINA PATEL, 17 | `af_bella` | IB DP Biology HL student · Confuses transcription and translation under pressure. |
| `dr_ho` | DR HO | `bm_george` | IB Biology Examiner · Distinguishes SL core vs HL mechanisms cleanly. |
| `atp` | ATP | `am_puck` | Energy-currency orb · Powers chemiosmosis, active transport & cycles. |
| `codon` | CODON | `bf_emma` | Molecular-genetics card · Guards 5'-to-3' synthesis, splicing & epigenetics. |
| `niche` | NICHE | `af_sky` | Ecosystem shield · Tracks carbon fluxes, clades & Hardy-Weinberg. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibbio"]`.

## Visual Kit (`lessons/engine/ibbio.js`)
- `ibbioDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibbioTitle(parent, epLine)` — Cold-open / title card for **CELL DIVISION**.
- `ibbioRoom(parent)` & `ibbioStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibbioCast(parent, kind, o)` — Animated cast puppets (`nina, dr_ho, atp, codon, niche`).
- `ibbioCard`, `ibbioSteps`, `ibbioCompare`, `ibbioStamp`, `ibbioQuizScene(S, o)`.
