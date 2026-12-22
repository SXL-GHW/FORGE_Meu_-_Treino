const workouts=[
{id:1,name:'Superiores A',sub:'Peito, costas, ombros, bíceps e tríceps',color:'#55a8ff',rest:'45–75 s',duration:'~ 60 min',focus:'Força e volume de membros superiores.',items:[['Supino reto (máquina)',3,'10–12','Peito','45–75 s','Mantenha as escápulas apoiadas e empurre sem travar os cotovelos.'],['Puxada frontal (pegada aberta)',3,'10–12','Costas','45–75 s','Puxe a barra em direção à parte alta do peito, sem balançar o tronco.'],['Remada baixa (cabo)',3,'12','Costas','45–75 s','Puxe os cotovelos para trás e controle a volta.'],['Supino inclinado (halteres)',3,'12','Peito','45–75 s','Desça os halteres com controle e mantenha os punhos alinhados.'],['Elevação lateral (ombros)',3,'15','Ombros','45–75 s','Eleve até a linha dos ombros sem impulso.'],['Tríceps na polia (corda)',3,'12','Tríceps','45–75 s','Mantenha os cotovelos próximos ao tronco.'],['Rosca direta (bíceps)',3,'12','Bíceps','45–75 s','Evite balançar o corpo e controle a descida.'],['Rosca de punho (barra ou halteres)',3,'15','Antebraço • flexores','45–60 s','Apoie os antebraços nas coxas, deixe os punhos livres e flexione somente os punhos.']]},
{id:2,name:'Inferiores A',sub:'Ênfase em quadríceps',color:'#35d49a',rest:'60–90 s',duration:'~ 60 min',focus:'Fortalecimento de quadríceps e membros inferiores.',items:[['Agachamento (Smith)',3,'10','Quadríceps','60–90 s','Mantenha os pés firmes e desça até a amplitude confortável.'],['Leg press 45°',3,'12','Quadríceps','60–90 s','Não tire o quadril do encosto nem trave os joelhos.'],['Cadeira extensora',3,'12','Quadríceps','60–90 s','Suba e desça de forma controlada.'],['Mesa flexora',3,'12','Posteriores','60–90 s','Evite tirar o quadril do apoio.'],['Cadeira abdutora',3,'15','Glúteos','60–90 s','Abra as pernas sem usar impulso.'],['Panturrilha (em pé)',3,'15','Panturrilhas','60–90 s','Faça amplitude completa, com pausa no alto.']]},
{id:3,name:'Cardio + Abdômen A',sub:'Condicionamento, queima de gordura e core',color:'#ff9c53',rest:'Conforme necessário',duration:'~ 60 min',focus:'Ritmo moderado e fortalecimento do core.',items:[['Esteira — caminhada acelerada',1,'20 min','Cardio','—','Mantenha um ritmo que permita sustentar o esforço.'],['Bicicleta',1,'15 min','Cardio','—','Pedale em ritmo moderado.'],['Abdominal na polia',3,'15','Abdômen','45 s','Flexione o tronco contraindo o abdômen, sem puxar com os braços.'],['Abdominal infra (elevação de pernas)',3,'15','Abdômen','45 s','Evite arquear a lombar durante a descida.'],['Prancha (isométrica)',3,'40 s','Core','45 s','Mantenha o corpo alinhado e contraia o abdômen.'],['Abdominal bicicleta',3,'20','Abdômen','45 s','Alterne os lados sem puxar a cabeça.']]},
{id:4,name:'Superiores B',sub:'Variação de estímulos para membros superiores',color:'#55a8ff',rest:'45–75 s',duration:'~ 60 min',focus:'Variação e definição da parte superior.',items:[['Desenvolvimento (máquina)',3,'12','Ombros','45–75 s','Empurre mantendo as costas apoiadas e sem hiperestender a lombar.'],['Remada articulada (máquina)',3,'10–12','Costas','45–75 s','Puxe com os cotovelos e controle o retorno.'],['Puxada neutra (polia)',3,'12','Costas','45–75 s','Puxe em direção à parte alta do peito.'],['Crucifixo (máquina)',3,'12','Peito','45–75 s','Aproxime os braços sem perder o controle da carga.'],['Elevação lateral (ombros)',3,'15','Ombros','45–75 s','Evite elevar os ombros em direção às orelhas.'],['Rosca martelo (bíceps)',3,'12','Bíceps','45–75 s','Mantenha as palmas voltadas uma para a outra.'],['Tríceps francês (halter)',3,'12','Tríceps','45–75 s','Mantenha os cotovelos apontados para frente.'],['Rosca inversa (barra ou halteres)',3,'12','Antebraço • braquiorradial','45–60 s','Use pegada pronada (palmas para baixo), mantenha os cotovelos junto ao corpo e evite embalar.']]},
{id:5,name:'Inferiores B',sub:'Ênfase em glúteos e posteriores',color:'#35d49a',rest:'60–90 s',duration:'~ 60 min',focus:'Fortalecimento de glúteos e cadeia posterior.',items:[['Elevação pélvica (hip thrust)',3,'10–12','Glúteos','60–90 s','Finalize contraindo os glúteos sem hiperestender a lombar.'],['Stiff (com halteres)',3,'10–12','Posteriores','60–90 s','Leve o quadril para trás mantendo a coluna neutra.'],['Mesa flexora',3,'12','Posteriores','60–90 s','Controle a volta sem soltar a carga.'],['Cadeira abdutora',3,'15','Glúteos','60–90 s','Abra as pernas com controle.'],['Agachamento sumô (com halter)',3,'12','Glúteos e adutores','60–90 s','Mantenha os joelhos acompanhando a direção dos pés.'],['Panturrilha (sentada)',3,'15','Panturrilhas','60–90 s','Faça a amplitude completa sem quicar.']]},
{id:6,name:'Cardio + Abdômen B',sub:'Alta queima calórica e fortalecimento do core',color:'#ff9c53',rest:'Conforme necessário',duration:'~ 60 min',focus:'Cardio intervalado e controle do core.',items:[['Esteira — intervalado',1,'35 min','Cardio','—','5 min aquecimento; 2 min caminhada rápida + 1 min caminhada mais intensa; repita até completar 35 min.'],['Abdominal na polia',3,'12','Abdômen','45 s','Flexione o tronco contraindo o abdômen.'],['Elevação de joelhos (cadeira romana)',3,'12','Abdômen','45 s','Eleve os joelhos sem balançar o corpo.'],['Prancha lateral',3,'30 s (cada lado)','Core','45 s','Mantenha quadril elevado e corpo alinhado.'],['Dead bug',3,'12 (cada lado)','Core','45 s','Estenda braço e perna opostos sem tirar a lombar do chão.']]}
];
const $=s=>document.querySelector(s);let current=null,completed=JSON.parse(localStorage.getItem('doneDays')||'[]'),checks=JSON.parse(localStorage.getItem('sets')||'{}'),timerInt=null,seconds=60;
function renderDays(){ $('#doneCount').textContent=completed.length;$('#weekBar').style.width=(completed.length/6*100)+'%';$('#days').innerHTML=workouts.map(w=>`<button class="day ${completed.includes(w.id)?'done':''}" data-id="${w.id}" style="--accent:${w.color}"><span class="num">DIA 0${w.id}</span><h3>${w.name}</h3><p>${w.sub}</p><span class="count">${w.items.length} exercícios　·　${w.duration}</span></button>`).join('');document.querySelectorAll('.day').forEach(b=>b.onclick=()=>openWorkout(+b.dataset.id));}
function openWorkout(id){current=workouts.find(w=>w.id===id);$('#days').classList.add('hidden');$('.section-head').classList.add('hidden');$('#workout').classList.remove('hidden');$('#workoutHead').innerHTML=`<div class="workout-title"><small>DIA 0${current.id} • ${current.duration.toUpperCase()}</small><h2>${current.name}</h2><p>${current.sub}<br><br><b>Foco:</b> ${current.focus}</p></div>`;$('#exerciseList').innerHTML=current.items.map((e,i)=>{let key=`${id}-${i}`,count=checks[key]||[];let gif=(id===1&&i===7)?new URL('./assets/wrist-curl.gif',document.baseURI).href:(id===4&&i===7)?new URL('./assets/reverse-curl.gif',document.baseURI).href:'';return `<article class="exercise"><div class="exercise-top"><div class="demo">${gif?`<img src="${gif}" alt="Demonstração animada de ${e[0]}">`:`<div class="placeholder">↗</div>`}</div><div class="ex-info"><h3>${e[0]}</h3><p>${e[5]}</p><div class="tags"><span class="tag">${e[3]}</span><span class="tag">${e[1]} × ${e[2]}</span></div></div></div><div class="sets">${Array.from({length:e[1]},(_,n)=>`<button class="set ${count.includes(n)?'checked':''}" data-key="${key}" data-n="${n}">${count.includes(n)?'✓':'○'} Série ${n+1}</button>`).join('')}</div><div class="exercise-actions"><span class="rest">Descanso: ${e[4]}</span><button data-rest="${e[4].includes('60')?60:45}">Iniciar descanso ↗</button></div></article>`}).join('');document.querySelectorAll('.set').forEach(b=>b.onclick=()=>{let k=b.dataset.key,n=+b.dataset.n;checks[k]??=[];checks[k]=checks[k].includes(n)?checks[k].filter(x=>x!==n):[...checks[k],n];localStorage.setItem('sets',JSON.stringify(checks));b.classList.toggle('checked');b.textContent=checks[k].includes(n)?`✓ Série ${n+1}`:`○ Série ${n+1}`});document.querySelectorAll('[data-rest]').forEach(b=>b.onclick=()=>startTimer(+b.dataset.rest));window.scrollTo(0,0);}
$('#backBtn').onclick=()=>{$('#workout').classList.add('hidden');$('#days').classList.remove('hidden');$('.section-head').classList.remove('hidden');renderDays();};$('#finishBtn').onclick=()=>{if(!completed.includes(current.id))completed.push(current.id);localStorage.setItem('doneDays',JSON.stringify(completed));$('#backBtn').click();};function startTimer(s){clearInterval(timerInt);seconds=s;$('#timer').classList.remove('hidden');updateTimer();timerInt=setInterval(()=>{seconds--;updateTimer();if(seconds<=0){clearInterval(timerInt);$('#timerValue').textContent='00:00';if(navigator.vibrate)navigator.vibrate([180,100,180]);}},1000)}function updateTimer(){$('#timerValue').textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;}$('#timerClose').onclick=()=>{$('#timer').classList.add('hidden');clearInterval(timerInt)};renderDays();
let deferredPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').classList.remove('hidden')});$('#installBtn').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#installBtn').classList.add('hidden')}};if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));


// Navegação inferior funcional
const extraView=document.getElementById('extraView');
const navItems=[...document.querySelectorAll('.nav-item')];
let fontScale=Number(localStorage.getItem('fontScale')||'1.08');
fontScale=Math.min(1.3,Math.max(1,fontScale));
document.documentElement.style.setProperty('--font-scale',fontScale);

function setActiveNav(view){
  navItems.forEach(btn=>{
    const active=btn.dataset.view===view;
    btn.classList.toggle('active',active);
    btn.setAttribute('aria-current',active?'page':'false');
  });
}
function showMain(view){
  $('#workout').classList.add('hidden');
  extraView.classList.add('hidden');
  $('#days').classList.toggle('hidden',view!=='treinos');
  $('.section-head').classList.toggle('hidden',view!=='treinos');
  setActiveNav(view);
  if(view==='treinos'){
    extraView.innerHTML='';
    renderDays();
  } else {
    $('#days').classList.add('hidden');
    $('.section-head').classList.add('hidden');
    extraView.classList.remove('hidden');
    if(view==='progresso')renderProgress();
    if(view==='ajustes')renderSettings();
  }
  window.scrollTo({top:0,behavior:'smooth'});
}
function renderProgress(){
  const totalSets=workouts.reduce((sum,w)=>sum+w.items.reduce((n,e)=>n+e[1],0),0);
  const completedSets=Object.values(checks).reduce((sum,a)=>sum+(Array.isArray(a)?a.length:0),0);
  extraView.innerHTML=`
  <div class="view-heading"><small>SEU DESEMPENHO</small><h2>Progresso</h2><p>Acompanhe os treinos concluídos e as séries marcadas neste aparelho.</p></div>
  <div class="stat-grid"><div class="stat"><strong>${completed.length}/6</strong><span>Treinos concluídos</span></div><div class="stat"><strong>${completedSets}</strong><span>Séries realizadas</span></div></div>
  <div class="view-card"><h3>Semana de treino</h3>${workouts.map(w=>`<div class="day-progress"><div class="day-progress-head"><span>Dia ${String(w.id).padStart(2,'0')} · ${w.name}</span><span>${completed.includes(w.id)?'Concluído':'Pendente'}</span></div><div class="mini-track"><i style="width:${completed.includes(w.id)?100:0}%"></i></div></div>`).join('')}</div>
  <div class="view-card"><h3>Volume de séries</h3><p class="note">${completedSets} de ${totalSets} séries marcadas como concluídas.</p><div class="mini-track"><i style="width:${Math.min(100,totalSets?completedSets/totalSets*100:0)}%"></i></div></div>`;
}
function renderSettings(){
  extraView.innerHTML=`
  <div class="view-heading"><small>PREFERÊNCIAS</small><h2>Ajustes</h2><p>Personalize a leitura e gerencie os dados salvos neste aparelho.</p></div>
  <div class="view-card">
  <div class="setting-row"><div><strong>Tamanho dos textos</strong><p>Ajuste a leitura para a tela do celular.</p></div><div class="setting-actions"><button class="setting-btn" id="fontDown">A−</button><button class="setting-btn" id="fontUp">A+</button></div></div>
  <div class="setting-row"><div><strong>Tamanho atual</strong><p>${Math.round(fontScale*100)}% do tamanho padrão</p></div></div>
  <div class="setting-row"><div><strong>Dados do treino</strong><p>O progresso fica salvo neste aparelho.</p></div><button class="danger-btn" id="resetProgress">Zerar</button></div></div>
  <p class="note">Atenção: zerar apaga os dias concluídos e todas as séries marcadas. Não altera os exercícios.</p>`;
  $('#fontDown').onclick=()=>changeFont(-.05);
  $('#fontUp').onclick=()=>changeFont(.05);
  $('#resetProgress').onclick=()=>{
    if(confirm('Deseja realmente apagar todo o progresso salvo neste aparelho?')){
      completed=[];checks={};localStorage.removeItem('doneDays');localStorage.removeItem('sets');renderSettings();
    }
  };
}
function changeFont(delta){
  fontScale=Math.min(1.3,Math.max(1,fontScale+delta));
  localStorage.setItem('fontScale',String(fontScale));
  document.documentElement.style.setProperty('--font-scale',fontScale);
  renderSettings();
}
navItems.forEach(btn=>btn.addEventListener('click',()=>showMain(btn.dataset.view)));
const previousBack=$('#backBtn').onclick;
$('#backBtn').onclick=()=>{previousBack();setActiveNav('treinos');};
const previousFinish=$('#finishBtn').onclick;
$('#finishBtn').onclick=()=>{previousFinish();setActiveNav('treinos');};
