---
schema_version: "1.0"
id: R1-CH1-CHAT-003
subject: R1
title: Logaritmelikning med andregradsuttrykk i ln x
chapter: "1 – Potenser og logaritmer"
topic:
  - logaritmelikninger
  - substitusjon
skills:
  - substituere u = ln x
  - løse andregradslikning
  - kontrollere gyldighet
difficulty: 5
source:
  source_id: R1-ALGEBRA-3-2026-12-03
  origin: chat_generated
  title: R1 Algebra 3 – Algebraisk problemløsing
  creator: ChatGPT i samarbeid med lærer
  school: null
  date: "2026-12-03"
  file: null
  page: null
  task_number: "gjenfunnet oppgave fra R1-undervisningshistorikk"
  conversation_ref: "R1 Algebra 3 og Elev 7 – desember 2026"
prompt: |
  Løs likningen:

  (ln x)^2 - 3 ln x - 4 = 0

  Vis hvordan du bruker substitusjon, og kontroller at løsningene er gyldige.
figures: []
answer: "x = e^4 eller x = e^(-1)"
solution: |
  Sett u = ln x. Da får vi

  u^2 - 3u - 4 = 0
  (u - 4)(u + 1) = 0

  Dermed er u = 4 eller u = -1.

  Gå tilbake til x:
  ln x = 4 gir x = e^4.
  ln x = -1 gir x = e^(-1).

  Begge løsningene er positive og oppfyller x > 0, som er definisjonskravet for ln x.
common_errors:
  - Glemme å gå tilbake fra u til x.
  - Behandle ln x som om det var x.
  - Ikke kontrollere at x er positiv.
quality_status: answer_checked
rights_status: unknown
rights_notes: "Chat-generert oppgave. Beholdes internt inntil gjenbruk og distribusjonsvilkår er avklart."
derived_from: null
version: 1
review_log:
  - date: "2026-12-15"
    reviewer: "Lærer/MathPlatform"
    action: "Kontrollregnet substitusjon, røtter og definisjonskrav"
    result: "Korrekt: x = e^4 eller x = e^(-1)."
teaching_evidence: []
---
