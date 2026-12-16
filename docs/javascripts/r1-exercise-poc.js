(() => {
"use strict";
const BRANCH = "poc/r1-teacher-student-14";
const FILES = [
"exercises/r1/chapter-1/R1-CH1-CHAT-001.md","exercises/r1/chapter-1/R1-CH1-CHAT-002.md","exercises/r1/chapter-1/R1-CH1-CHAT-003.md","exercises/r1/chapter-1/R1-CH1-CHAT-004.md",
"exercises/r1/chapter-1/R1-CH1-LK-007.md","exercises/r1/chapter-1/R1-CH1-LK-008.md","exercises/r1/chapter-1/R1-CH1-LK-010.md","exercises/r1/chapter-1/R1-CH1-LK-011.md",
"exercises/r1/chapter-2/R1-CH2-26-003.md","exercises/r1/chapter-2/R1-CH2-26-004.md","exercises/r1/chapter-2/R1-CH2-26-005.md",
"exercises/r1/chapter-3/R1-CH3-39-001.md","exercises/r1/chapter-3/R1-CH3-39-002.md","exercises/r1/chapter-3/R1-CH3-39-004.md"
];
const $ = id => document.getElementById(id);
let tasks = [], selected = [], current = 0, observations = JSON.parse(localStorage.getItem("r1-poc-observations") || "{}"), studentWork = JSON.parse(localStorage.getItem("r1-poc-work") || "{}");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function parseFrontmatter(raw) {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) throw new Error("Ugyldig oppgavefil");
  const data = window.jsyaml.load(m[1]);
  return {...data, body:m[2]};
}
function markdown(s) {
  return window.marked.parse(String(s || ""), {breaks:true});
}
async function loadTasks() {
  const results = await Promise.all(FILES.map(async path => {
    const url = "https://raw.githubusercontent.com/smigalni/matte/" + BRANCH + "/" + path;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Kunne ikke hente " + path);
    return parseFrontmatter(await response.text());
  }));
  tasks = results;
  $("poc-status").textContent = tasks.length + " oppgaver lastet";
  buildFilters(); renderTaskList();
}
function buildFilters() {
  const topics = [...new Set(tasks.flatMap(t => t.topic || []))].sort();
  $("topic-filter").innerHTML = '<option value="">Alle temaer</option>' + topics.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join("");
}
function filteredTasks() {
  const topic=$("topic-filter").value, chapter=$("chapter-filter").value;
  return tasks.filter(t => (!topic || (t.topic||[]).includes(topic)) && (!chapter || String(t.id).includes("CH"+chapter+"-")));
}
function renderTaskList() {
  const list = filteredTasks();
  $("task-list").innerHTML = list.map(t => '<label class="poc-check"><input type="checkbox" data-task="'+esc(t.id)+'" '+(selected.includes(t.id)?"checked":"")+'> <span><strong>'+esc(t.title)+'</strong><small>'+esc(t.id)+' · Nivå '+esc(t.difficulty)+'</small></span></label>').join("") || "<p>Ingen oppgaver i dette utvalget.</p>";
  $("task-list").querySelectorAll("input").forEach(input => input.addEventListener("change", () => {
    selected = input.checked ? [...selected,input.dataset.task] : selected.filter(id=>id!==input.dataset.task);
    renderTaskList();
  }));
}
function activeTask() { return tasks.find(t=>t.id===selected[current]); }
function renderTeacher() {
  const t=activeTask();
  $("teacher-counter").textContent = selected.length ? (current+1)+" / "+selected.length : "0 / 0";
  if(!t){$("teacher-task-title").textContent="Velg en oppgave";$("teacher-task-body").innerHTML="<p>Velg en oppgave i listen til venstre.</p>";$("teacher-solution").hidden=true;return;}
  $("teacher-task-title").textContent=t.title;
  $("teacher-task-body").innerHTML=markdown(t.prompt);
  $("teacher-solution").hidden=false;
  $("teacher-solution").innerHTML="<h4>Fasit</h4>"+markdown(t.answer||"Ikke registrert")+(t.solution?"<h4>Løsningsforslag</h4>"+markdown(t.solution):"");
  const saved=observations[t.id]||{};
  $("mastery").value=saved.mastery||"not_observed"; $("teacher-note").value=saved.note||"";
  typeset();
}
function renderStudent() {
  const t=activeTask();
  $("student-counter").textContent=selected.length ? "Oppgave "+(current+1)+" av "+selected.length : "Ingen oppgaver";
  if(!t){$("student-task-title").textContent="Undervisningsøkten er ikke startet";$("student-task-body").innerHTML="<p>Læreren velger oppgavene og starter økten.</p>";$("student-work").value="";return;}
  $("student-task-title").textContent=t.title;
  $("student-task-body").innerHTML=markdown(t.prompt);
  $("student-work").value=studentWork[t.id]||"";
  typeset();
}
function typeset(){ if(window.MathJax?.typesetPromise) window.MathJax.typesetPromise([$("teacher-task-body"),$("teacher-solution"),$("student-task-body")]);}
function move(delta){ if(!selected.length)return; current=Math.max(0,Math.min(selected.length-1,current+delta)); renderTeacher();renderStudent(); }
function setMode(mode){document.querySelectorAll(".poc-tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));$("teacher-panel").hidden=mode!=="teacher";$("student-panel").hidden=mode!=="student";if(mode==="student")renderStudent();else renderTeacher();}
$("topic-filter").addEventListener("change",renderTaskList);$("chapter-filter").addEventListener("change",renderTaskList);
$("suggest-plan").addEventListener("click",()=>{const list=filteredTasks();const limit=Math.max(2,Math.round(Number($("duration").value)/12));selected=list.slice(0,limit).map(t=>t.id);current=0;renderTaskList();renderTeacher();renderStudent();});
$("start-lesson").addEventListener("click",()=>{current=0;renderTeacher();renderStudent();setMode("student");});
$("prev-task").addEventListener("click",()=>move(-1));$("next-task").addEventListener("click",()=>move(1));$("student-prev").addEventListener("click",()=>move(-1));$("student-next").addEventListener("click",()=>{studentWork[activeTask()?.id||""]=$("student-work").value;localStorage.setItem("r1-poc-work",JSON.stringify(studentWork));move(1);});
$("student-work").addEventListener("input",()=>{const t=activeTask();if(t){studentWork[t.id]=$("student-work").value;localStorage.setItem("r1-poc-work",JSON.stringify(studentWork));}});
$("save-observation").addEventListener("click",()=>{const t=activeTask();if(!t)return;observations[t.id]={mastery:$("mastery").value,note:$("teacher-note").value,updatedAt:new Date().toISOString()};localStorage.setItem("r1-poc-observations",JSON.stringify(observations));$("save-status").textContent="Lagret lokalt";});
document.querySelectorAll(".poc-tab").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.mode)));
loadTasks().then(()=>{selected=tasks.map(t=>t.id);renderTaskList();renderTeacher();renderStudent();}).catch(err=>{$("poc-status").textContent="Feil ved lasting";$("poc-status").title=err.message;console.error(err);});
})();