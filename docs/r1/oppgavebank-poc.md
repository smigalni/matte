# R1 – lærer/elev-POC

Dette er en praktisk prototype for å teste de 14 registrerte R1-oppgavene i en felles arbeidsflyt.

<div id="r1-poc" class="r1-poc">
  <div class="poc-header">
    <div><span class="poc-eyebrow">MATHPLATFORM · PILOT</span><h2>R1 undervisningsrom</h2><p>Samme oppgavebank. To arbeidsflater.</p></div>
    <div class="poc-status" id="poc-status">Laster oppgaver …</div>
  </div>
  <div class="poc-tabs" role="tablist" aria-label="Velg modus">
    <button type="button" class="poc-tab active" data-mode="teacher">Lærermodus</button>
    <button type="button" class="poc-tab" data-mode="student">Elevmodus</button>
  </div>
  <section id="teacher-panel" class="poc-panel">
    <div class="poc-columns">
      <aside class="poc-sidebar">
        <h3>Planlegg økten</h3>
        <label>Tema<select id="topic-filter"><option value="">Alle temaer</option></select></label>
        <label>Kapittel<select id="chapter-filter"><option value="">Alle kapitler</option><option value="1">Kapittel 1</option><option value="2">Kapittel 2</option><option value="3">Kapittel 3</option></select></label>
        <label>Varighet<select id="duration"><option value="30">30 minutter</option><option value="45">45 minutter</option><option value="60" selected>60 minutter</option><option value="90">90 minutter</option></select></label>
        <button id="suggest-plan" class="poc-primary" type="button">Foreslå oppgaver</button>
        <p class="poc-muted">Velg oppgavene som skal inngå i økten. Oppgavene er hentet fra R1-katalogen.</p>
        <div id="task-list" class="poc-task-list"></div>
        <button id="start-lesson" class="poc-primary" type="button">Start undervisningsøkt</button>
      </aside>
      <main class="poc-main">
        <div class="poc-task-top"><div><span class="poc-eyebrow">LÆRERENS ARBEIDSFLATE</span><h3 id="teacher-task-title">Velg en oppgave</h3></div><span id="teacher-counter" class="poc-counter">0 / 0</span></div>
        <div id="teacher-task-body" class="poc-task-body"><p>Velg en oppgave i listen til venstre for å se oppgavetekst, fasit og løsningsforslag.</p></div>
        <div id="teacher-solution" class="poc-solution" hidden></div>
        <div class="poc-observation">
          <h4>Observasjoner fra timen</h4>
          <label>Mestring<select id="mastery"><option value="not_observed">Ikke vurdert</option><option value="independent">Mestret selvstendig</option><option value="with_hint">Mestret med hint</option><option value="not_yet">Ikke mestret ennå</option></select></label>
          <label>Lærernotat<textarea id="teacher-note" rows="3" placeholder="Hva observerte du? Hva bør eleven øve mer på?"></textarea></label>
          <button id="save-observation" class="poc-secondary" type="button">Lagre observasjon</button>
          <span id="save-status" class="poc-muted" aria-live="polite"></span>
        </div>
        <div class="poc-nav"><button id="prev-task" class="poc-secondary" type="button">Forrige</button><button id="next-task" class="poc-primary" type="button">Neste oppgave</button></div>
      </main>
    </div>
  </section>
  <section id="student-panel" class="poc-panel" hidden>
    <div class="poc-student-shell">
      <div class="poc-student-top"><span class="poc-eyebrow">ELEVENS ARBEIDSFLATE</span><span id="student-counter" class="poc-counter">Oppgave 0 av 0</span></div>
      <h2 id="student-task-title">Undervisningsøkten er ikke startet</h2>
      <div id="student-task-body" class="poc-task-body"><p>Læreren velger oppgavene og starter økten.</p></div>
      <label class="poc-answer-label">Mitt arbeid<textarea id="student-work" rows="5" placeholder="Skriv svaret og vis mellomregningen din her …"></textarea></label>
      <div class="poc-nav"><button id="student-prev" class="poc-secondary" type="button">Forrige</button><button id="student-next" class="poc-primary" type="button">Neste oppgave</button></div>
    </div>
  </section>
  <div class="poc-footnote">POC: økt og observasjoner lagres lokalt i denne nettleseren. Ikke bruk ekte elevopplysninger. Dette er ikke sikker flerbrukersynkronisering.</div>
</div>
