let info = {nome:"",turma:"",escola:""};
let disciplinas = [];
let horario = [];
let notas = [];

// ---- ABAS ----
function switchTab(id){
  document.querySelectorAll(".tab-content").forEach(t=>t.style.display="none");
  document.getElementById(id).style.display="block";
  if(id==="tab-disciplinas"||id==="tab-horario"||id==="tab-notas") updateSelects();
}

// ---- MODO ESCURO ----
function toggleDark(){document.body.classList.toggle("dark");}

// ---- INFORMAÇÕES ----
function saveInfo(){
  info.nome=document.getElementById("nome").value;
  info.turma=document.getElementById("turma").value;
  info.escola=document.getElementById("escola").value;
  alert("Informações salvas!");
}

// ---- DISCIPLINAS ----
function addDisciplina(){
  const d=document.getElementById("disciplinaName").value.trim();
  if(d==="") return;
  disciplinas.push(d);
  renderDisciplinas();
  document.getElementById("disciplinaName").value="";
}

function renderDisciplinas(){
  const ul=document.getElementById("disciplinasList");
  ul.innerHTML="";
  disciplinas.forEach((d,i)=>{
    const li=document.createElement("li");
    li.textContent=d;
    const btn=document.createElement("button");
    btn.textContent="❌";
    btn.onclick=()=>{disciplinas.splice(i,1); renderDisciplinas();}
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

// ---- HORÁRIO ----
function updateSelects(){
  const sel=document.getElementById("selectDisciplina");
  const selNota=document.getElementById("selectDisciplinaNota");
  sel.innerHTML=""; selNota.innerHTML="";
  disciplinas.forEach(d=>{ sel.appendChild(new Option(d,d)); selNota.appendChild(new Option(d,d)); });
}

function addAula(){
  const disciplina=document.getElementById("selectDisciplina").value;
  const dia=document.getElementById("dia").value.trim();
  const hi=document.getElementById("horaInicio").value;
  const hf=document.getElementById("horaFim").value;
  if(!disciplina||!dia||!hi||!hf) return;
  horario.push({disciplina,dia,horaInicio:hi,horaFim:hf});
  renderHorario();
}

function renderHorario(){
  const ul=document.getElementById("horarioList");
  ul.innerHTML="";
  horario.forEach((a,i)=>{
    const li=document.createElement("li");
    li.textContent=`${a.dia} - ${a.horaInicio}-${a.horaFim} : ${a.disciplina}`;
    const btn=document.createElement("button"); btn.textContent="❌";
    btn.onclick=()=>{horario.splice(i,1); renderHorario();}
    li.appendChild(btn); ul.appendChild(li);
  });
}

// ---- NOTAS ----
function addNota(){
  const disciplina=document.getElementById("selectDisciplinaNota").value;
  const tipo=document.getElementById("tipoNota").value.trim();
  const valor=Number(document.getElementById("notaValor").value);
  if(!disciplina||!tipo||isNaN(valor)) return;
  notas.push({disciplina,tipo,valor});
  renderNotas();
}

function renderNotas(){
  const ul=document.getElementById("notasList"); ul.innerHTML="";
  notas.forEach((n,i)=>{
    const li=document.createElement("li");
    li.textContent=`${n.disciplina} - ${n.tipo} : ${n.valor}`;
    const btn=document.createElement("button"); btn.textContent="❌";
    btn.onclick=()=>{notas.splice(i,1); renderNotas();}
    li.appendChild(btn); ul.appendChild(li);
  });
}

// ---- EXPORTAR/IMPORTAR ----
function exportData(){
  const data={info,disciplinas,horario,notas};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download="meus_dados.json"; a.click();
}

function importData(){
  const file=document.getElementById("importFile").files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=e=>{
    const data=JSON.parse(e.target.result);
    info=data.info||info;
    disciplinas=data.disciplinas||disciplinas;
    horario=data.horario||horario;
    notas=data.notas||notas;
    // atualizar campos e listas
    document.getElementById("nome").value=info.nome;
    document.getElementById("turma").value=info.turma;
    document.getElementById("escola").value=info.escola;
    renderDisciplinas(); renderHorario(); renderNotas(); updateSelects();
  }
  reader.readAsText(file);
}