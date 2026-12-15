---
schema_version: "1.0"
id: R1-CH1-CHAT-002
subject: R1
title: Logaritmelikning med nullprodukt og definisjonsmengde
chapter: "1 – Potenser og logaritmer"
topic:
  - logaritmelikninger
  - definisjonsmengde
skills:
  - bruke nullproduktregelen
  - kontrollere logaritmeargument
  - forkaste ugyldig løsning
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
  task_number: "gjenfunnet oppgave 6"
  conversation_ref: "R1 Algebra 3 – samtale 3. desember 2026"
prompt: |
  Løs likningen:

  (lg x - lg 3) * lg(x - 3) = 0

  Husk å kontrollere definisjonsmengden.
figures: []
answer: "x = 4"
solution: |
  Først må begge logaritmeargumentene være positive. Kravene er x > 0 og x - 3 > 0, altså x > 3.

  Nullproduktregelen gir to muligheter:

  1) lg x - lg 3 = 0
     lg x = lg 3, så x = 3. Dette er ikke tillatt fordi x > 3.

  2) lg(x - 3) = 0
     x - 3 = 1, så x = 4. Denne løsningen oppfyller x > 3.

  Den eneste gyldige løsningen er x = 4.
common_errors:
  - Godta x = 3 uten å kontrollere definisjonsmengden.
  - Bruke nullproduktregelen uten å sette hvert produktledd lik null.
quality_status: answer_checked
rights_status: unknown
rights_notes: "Chat-generert oppgave. Beholdes internt inntil gjenbruk og distribusjonsvilkår er avklart."
derived_from: null
version: 1
review_log:
  - date: "2026-12-15"
    reviewer: "Lærer/MathPlatform"
    action: "Kontrollregnet fasit, definisjonsmengde og løsningsmetode"
    result: "Korrekt: x = 4. Kandidaten x = 3 forkastes."
teaching_evidence: []
---
