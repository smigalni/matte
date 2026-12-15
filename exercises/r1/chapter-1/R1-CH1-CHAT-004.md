---
schema_version: "1.0"
id: R1-CH1-CHAT-004
subject: R1
title: Sammenligne potenser uten desimalutregning
chapter: "1 – Potenser og logaritmer"
topic:
  - potensregler
  - tallforståelse
  - ulikheter
skills:
  - sammenligne eksponentialuttrykk
  - bruke monotoni
  - begrunne ulikheter eksakt
difficulty: 6
source:
  source_id: R1-HELHETLIG-EKSAMENSTRENING-2026-12-15
  origin: chat_generated
  title: R1 – Helhetlig eksamenstrening
  creator: ChatGPT i samarbeid med lærer
  school: null
  date: "2026-12-15"
  file: null
  page: null
  task_number: "Kapittel 1 – oppgave 6"
  conversation_ref: "R1 – Helhetlig eksamenstrening, 15. desember 2026"
prompt: |
  Sett tallene i stigende rekkefølge. Du skal ikke regne ut tilnærmede verdier:

  2^(sqrt(3)), 4, 3^(sqrt(2))

  Begrunn rekkefølgen matematisk.
figures: []
answer: "2^(sqrt(3)) < 4 < 3^(sqrt(2))"
solution: |
  Først sammenligner vi 2^(sqrt(3)) med 4 = 2^2. Siden sqrt(3) < 2 og grunntallet 2 er større enn 1, får vi

  2^(sqrt(3)) < 2^2 = 4.

  Deretter viser vi at 3^(sqrt(2)) > 4. Vi vet at sqrt(2) > 4/3, fordi begge tallene er positive og 2 > 16/9.

  Dermed er 3^(sqrt(2)) > 3^(4/3). Videre er 3^(4/3) > 4, siden opphøying i tredje potens gir 3^4 = 81 > 4^3 = 64.

  Altså er rekkefølgen 2^(sqrt(3)) < 4 < 3^(sqrt(2)).
common_errors:
  - Sammenligne bare eksponentene selv om grunntallene er ulike.
  - Bruke desimaltall eller kalkulator i stedet for en eksakt begrunnelse.
  - Glemme at potensfunksjonen med grunntall større enn 1 er voksende.
quality_status: answer_checked
rights_status: unknown
rights_notes: "Chat-generert oppgave. Beholdes internt inntil gjenbruk og distribusjonsvilkår er avklart."
derived_from: null
version: 1
review_log:
  - date: "2026-12-15"
    reviewer: "Lærer/MathPlatform"
    action: "Kontrollert eksakt ulikhetsbevis"
    result: "Korrekt rekkefølge er 2^(sqrt(3)) < 4 < 3^(sqrt(2))."
teaching_evidence: []
---
