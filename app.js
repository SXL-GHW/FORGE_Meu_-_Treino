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


// V3 — personalização visual, parâmetros de treino, carga e evolução corporal.
const defaultPrefs={theme:'dark',accent:'blue',series:3,reps:12};
let prefs={...defaultPrefs,...JSON.parse(localStorage.getItem('prefsV3')||'{}')};
let exerciseLoads=JSON.parse(localStorage.getItem('exerciseLoadsV3')||'{}');
let bodyProfile=JSON.parse(localStorage.getItem('bodyProfileV3')||'{"height":0,"weight":0}');
let weightLog=JSON.parse(localStorage.getItem('weightLogV3')||'[]');
let planWeeks=Number(localStorage.getItem('planWeeksV3')||'12');

const palettes={
 blue:{main:'#55a8ff',soft:'#17365a',glow:'#1d4b7a'},
 green:{main:'#35d49a',soft:'#123d35',glow:'#155d49'},
 purple:{main:'#b18aff',soft:'#35245c',glow:'#4b2f7b'},
 orange:{main:'#ff9c53',soft:'#54301b',glow:'#7b421c'}
};
function savePrefs(){localStorage.setItem('prefsV3',JSON.stringify(prefs));applyAppearance();}
function applyAppearance(){
 document.documentElement.dataset.theme=prefs.theme;
 document.documentElement.style.setProperty('--accent',palettes[prefs.accent].main);
 document.documentElement.style.setProperty('--accent-soft',palettes[prefs.accent].soft);
 document.documentElement.style.setProperty('--accent-glow',palettes[prefs.accent].glow);
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=prefs.theme==='light'?'#f2f5fa':'#080e19';
}
function saveProfile(){localStorage.setItem('bodyProfileV3',JSON.stringify(bodyProfile));}
function bmiValue(){return bodyProfile.height>0&&bodyProfile.weight>0?bodyProfile.weight/((bodyProfile.height/100)**2):null;}
function bmiLabel(v){if(v===null)return 'Informe altura e peso';if(v<18.5)return 'Abaixo do peso';if(v<25)return 'Faixa adequada';if(v<30)return 'Sobrepeso';if(v<35)return 'Obesidade grau I';if(v<40)return 'Obesidade grau II';return 'Obesidade grau III';}
function fmtKg(v){return Number(v).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+' kg';}
function imageForExercise(day,index,e){
 const n=e[0].toLowerCase();
 if(/supino reto|crucifixo/.test(n))return 'chest-press';
 if(/puxada frontal/.test(n))return 'lat-pulldown';
 if(/remada baixa/.test(n))return 'seated-row';
 if(/supino inclinado/.test(n))return 'incline-press';
 if(/elevação lateral/.test(n))return 'lateral-raise';
 if(/tríceps na polia|tríceps francês/.test(n))return 'triceps-pushdown';
 if(/rosca direta|rosca martelo/.test(n))return 'biceps-curl';
 if(/rosca de punho|rosca inversa/.test(n))return 'wrist-curl';
 if(/agachamento \(smith\)/.test(n))return 'smith-squat';
 if(/leg press/.test(n))return 'leg-press';
 if(/extensora/.test(n))return 'leg-extension';
 if(/mesa flexora/.test(n))return 'leg-curl';
 if(/abdutora/.test(n))return 'hip-abduction';
 if(/panturrilha/.test(n))return 'calf-raise';
 if(/desenvolvimento/.test(n))return 'shoulder-press';
 if(/remada articulada/.test(n))return 'chest-supported-row';
 if(/stiff|elevação pélvica|agachamento sumô/.test(n))return 'smith-squat';
 if(/esteira|bicicleta/.test(n))return 'cardio';
 return 'core';
}
function imagePath(key){return key==='cardio'?'assets/exercises/cardio.svg':key==='core'?'assets/exercises/core.svg':`assets/exercises/${key}.webp`;}
function adjustedSeries(e){return e[3]==='Cardio'?e[1]:prefs.series;}
function adjustedReps(e){
 if(e[3]==='Cardio'||/min|\bs\b/i.test(e[2]))return e[2];
 return String(prefs.reps);
}
function loadKey(day,index){return `${day}-${index}`;}
function openWorkout(id){
 current=workouts.find(w=>w.id===id);
 $('#days').classList.add('hidden');$('.section-head').classList.add('hidden');$('#workout').classList.remove('hidden');
 $('#workoutHead').innerHTML=`<div class="workout-title"><small>DIA 0${current.id} • ${current.duration.toUpperCase()}</small><h2>${current.name}</h2><p>${current.sub}<br><br><b>Foco:</b> ${current.focus}</p></div>`;
 $('#exerciseList').innerHTML=current.items.map((e,i)=>{
  const key=loadKey(id,i), count=checks[key]||[], series=adjustedSeries(e), reps=adjustedReps(e), load=Number(exerciseLoads[key]||0), img=imagePath(imageForExercise(id,i,e));
  return `<article class="exercise"><div class="exercise-top"><div class="demo"><img src="${img}" alt="Ilustração de execução: ${e[0]}" loading="lazy" onerror="this.src='assets/exercises/core.svg'"></div><div class="ex-info"><h3>${e[0]}</h3><p>${e[5]}</p><div class="tags"><span class="tag">${e[3]}</span><span class="tag">${series} × ${reps}</span></div></div></div>
  <div class="load-control"><span>Carga</span><button type="button" data-load-delta="-1" data-key="${key}" aria-label="Diminuir carga">−</button><strong id="load-${key}">${load.toLocaleString('pt-BR',{maximumFractionDigits:1})} kg</strong><button type="button" data-load-delta="1" data-key="${key}" aria-label="Aumentar carga">＋</button></div>
  <div class="sets">${Array.from({length:series},(_,n)=>`<button class="set ${count.includes(n)?'checked':''}" data-key="${key}" data-n="${n}">${count.includes(n)?'✓':'○'} Série ${n+1}</button>`).join('')}</div>
  <div class="exercise-actions"><span class="rest">Descanso: ${e[4]}</span><button data-rest="${e[4].includes('60')?60:45}">Iniciar descanso ↗</button></div></article>`;
 }).join('');
 document.querySelectorAll('.set').forEach(b=>b.onclick=()=>{let k=b.dataset.key,n=+b.dataset.n;checks[k]??=[];checks[k]=checks[k].includes(n)?checks[k].filter(x=>x!==n):[...checks[k],n];localStorage.setItem('sets',JSON.stringify(checks));b.classList.toggle('checked');b.textContent=checks[k].includes(n)?`✓ Série ${n+1}`:`○ Série ${n+1}`;});
 document.querySelectorAll('[data-rest]').forEach(b=>b.onclick=()=>startTimer(+b.dataset.rest));
 document.querySelectorAll('[data-load-delta]').forEach(b=>b.onclick=()=>{const k=b.dataset.key;exerciseLoads[k]=Math.max(0,Number(exerciseLoads[k]||0)+Number(b.dataset.loadDelta));localStorage.setItem('exerciseLoadsV3',JSON.stringify(exerciseLoads));$('#load-'+k).textContent=exerciseLoads[k].toLocaleString('pt-BR',{maximumFractionDigits:1})+' kg';});
 window.scrollTo(0,0);
}
function renderSettings(){
 extraView.innerHTML=`<div class="view-heading"><small>PREFERÊNCIAS</small><h2>Ajustes</h2><p>Personalize a aparência e os parâmetros do seu treino.</p></div>
 <div class="view-card"><h3>Aparência</h3><div class="setting-row"><div><strong>Tema</strong><p>Escolha entre claro e escuro.</p></div><div class="segmented"><button data-theme-choice="light" class="${prefs.theme==='light'?'selected':''}">☀ Claro</button><button data-theme-choice="dark" class="${prefs.theme==='dark'?'selected':''}">☾ Escuro</button></div></div>
 <div class="setting-row color-row"><div><strong>Cor principal</strong><p>Personalize os destaques do aplicativo.</p></div><div class="swatches">${Object.entries({blue:'#55a8ff',green:'#35d49a',purple:'#b18aff',orange:'#ff9c53'}).map(([name,color])=>`<button class="swatch ${prefs.accent===name?'selected':''}" data-accent="${name}" style="--swatch:${color}" aria-label="Cor ${name}" title="${name}"></button>`).join('')}</div></div></div>
 <div class="view-card"><h3>Configuração do treino</h3><div class="setting-row"><div><strong>Séries por exercício</strong><p>Aplicado aos exercícios de musculação.</p></div><div class="segmented"><button data-series="3" class="${prefs.series===3?'selected':''}">3 séries</button><button data-series="4" class="${prefs.series===4?'selected':''}">4 séries</button></div></div>
 <div class="setting-row"><div><strong>Repetições por série</strong><p>Escolha a meta padrão.</p></div><div class="segmented"><button data-reps="10" class="${prefs.reps===10?'selected':''}">10</button><button data-reps="12" class="${prefs.reps===12?'selected':''}">12</button><button data-reps="15" class="${prefs.reps===15?'selected':''}">15</button></div></div></div>
 <div class="view-card"><h3>Outras opções</h3><div class="setting-row"><div><strong>Tamanho dos textos</strong><p>${Math.round(fontScale*100)}% do tamanho padrão.</p></div><div class="setting-actions"><button class="setting-btn" id="fontDown">A−</button><button class="setting-btn" id="fontUp">A＋</button></div></div><div class="setting-row"><div><strong>Dados do treino</strong><p>Apagar séries marcadas e treinos concluídos.</p></div><button class="danger-btn" id="resetProgress">Zerar</button></div></div>`;
 document.querySelectorAll('[data-theme-choice]').forEach(b=>b.onclick=()=>{prefs.theme=b.dataset.themeChoice;savePrefs();renderSettings();});
 document.querySelectorAll('[data-accent]').forEach(b=>b.onclick=()=>{prefs.accent=b.dataset.accent;savePrefs();renderSettings();});
 document.querySelectorAll('[data-series]').forEach(b=>b.onclick=()=>{prefs.series=Number(b.dataset.series);savePrefs();renderSettings();});
 document.querySelectorAll('[data-reps]').forEach(b=>b.onclick=()=>{prefs.reps=Number(b.dataset.reps);savePrefs();renderSettings();});
 $('#fontDown').onclick=()=>changeFont(-.05);$('#fontUp').onclick=()=>changeFont(.05);
 $('#resetProgress').onclick=()=>{if(confirm('Deseja apagar os treinos concluídos e as séries marcadas?')){completed=[];checks={};localStorage.removeItem('doneDays');localStorage.removeItem('sets');renderSettings();}};
}
function renderProgress(){
 const totalSets=workouts.reduce((sum,w)=>sum+w.items.reduce((n,e)=>n+(e[3]==='Cardio'?e[1]:prefs.series),0),0);
 const completedSets=Object.values(checks).reduce((sum,a)=>sum+(Array.isArray(a)?a.length:0),0);
 const bmi=bmiValue();
 const last=weightLog.length?weightLog[weightLog.length-1].weight:bodyProfile.weight;
 const first=weightLog.length?weightLog[0].weight:bodyProfile.weight;
 const delta=weightLog.length>1?last-first:0;
 const currentWeek=weightLog.length+1;
 const chartPoints=weightLog.map((x,i)=>({x:i+1,y:x.weight}));
 const minW=chartPoints.length?Math.min(...chartPoints.map(p=>p.y))-1:0,maxW=chartPoints.length?Math.max(...chartPoints.map(p=>p.y))+1:1;
 const chart=chartPoints.length>1?`<svg class="weight-chart" viewBox="0 0 320 160" role="img" aria-label="Gráfico de evolução do peso"><line x1="22" y1="12" x2="22" y2="135"/><line x1="22" y1="135" x2="306" y2="135"/><polyline points="${chartPoints.map((p,i)=>`${22+i*(284/Math.max(1,chartPoints.length-1))},${135-(p.y-minW)/(maxW-minW||1)*115}`).join(' ')}"/><g>${chartPoints.map((p,i)=>`<circle cx="${22+i*(284/Math.max(1,chartPoints.length-1))}" cy="${135-(p.y-minW)/(maxW-minW||1)*115}" r="4"/><text x="${22+i*(284/Math.max(1,chartPoints.length-1))}" y="153" text-anchor="middle">S${p.x}</text>`).join('')}</g></svg>`:'<p class="note">Registre pelo menos dois pesos semanais para visualizar o gráfico comparativo.</p>';
 extraView.innerHTML=`<div class="view-heading"><small>SEU DESEMPENHO</small><h2>Progresso</h2><p>Acompanhe seus treinos e a evolução do peso ao longo das semanas.</p></div>
 <div class="stat-grid"><div class="stat"><strong>${completed.length}/6</strong><span>Treinos concluídos</span></div><div class="stat"><strong>${completedSets}</strong><span>Séries realizadas</span></div></div>
 <div class="view-card"><h3>Dados corporais</h3><div class="form-grid"><label>Altura (cm)<input id="heightInput" type="number" min="80" max="250" step="0.5" value="${bodyProfile.height||''}" placeholder="Ex.: 175"></label><label>Peso atual (kg)<input id="weightInput" type="number" min="20" max="350" step="0.1" value="${bodyProfile.weight||''}" placeholder="Ex.: 82,0"></label></div><button class="primary-btn" id="saveProfile">Salvar dados</button><div class="bmi-box"><span>IMC calculado</span><strong>${bmi===null?'—':bmi.toFixed(1).replace('.',',')}</strong><b>${bmiLabel(bmi)}</b></div><p class="note">IMC é um indicador geral de triagem e não avalia sozinho a composição corporal.</p></div>
 <div class="view-card"><h3>Acompanhamento</h3><div class="setting-row"><div><strong>Duração do acompanhamento</strong><p>Defina por quantas semanas deseja acompanhar.</p></div><select id="planWeeks">${[4,6,8,10,12,16,20,24,36,52].map(n=>`<option value="${n}" ${planWeeks===n?'selected':''}>${n} semanas</option>`).join('')}</select></div><div class="day-progress-head"><span>Progresso do plano</span><span>${Math.min(weightLog.length,planWeeks)} de ${planWeeks} semanas</span></div><div class="mini-track"><i style="width:${Math.min(100,weightLog.length/planWeeks*100)}%"></i></div></div>
 <div class="view-card"><h3>Resumo semanal de treino</h3>${workouts.map(w=>`<div class="day-progress"><div class="day-progress-head"><span>Dia ${String(w.id).padStart(2,'0')} · ${w.name}</span><span>${completed.includes(w.id)?'Concluído':'Pendente'}</span></div><div class="mini-track"><i style="width:${completed.includes(w.id)?100:0}%"></i></div></div>`).join('')}<p class="note">${completedSets} de ${totalSets} séries marcadas como concluídas.</p></div>
 <div class="view-card"><h3>Evolução do peso</h3><div class="weight-summary"><div><span>Primeiro registro</span><strong>${first?fmtKg(first):'—'}</strong></div><div><span>Último registro</span><strong>${last?fmtKg(last):'—'}</strong></div><div><span>Variação</span><strong>${weightLog.length>1?(delta>0?'+':'')+delta.toFixed(1).replace('.',',')+' kg':'—'}</strong></div></div>${chart}<div class="weight-history">${weightLog.map((x,i)=>`<div><span>Semana ${x.week}</span><strong>${fmtKg(x.weight)}</strong></div>`).join('')}</div>${weightLog.length<planWeeks?`<div class="weekly-entry"><h4>Registrar peso da semana ${currentWeek}</h4><p class="note">Ao concluir sua semana de acompanhamento, informe o peso atual para atualizar o comparativo.</p><label>Peso desta semana (kg)<input id="weeklyWeight" type="number" min="20" max="350" step="0.1" value="${bodyProfile.weight||''}" placeholder="Ex.: 81,5"></label><button class="primary-btn" id="saveWeeklyWeight">Salvar peso da semana</button></div>`:'<p class="note">A duração definida foi concluída. Altere o número de semanas em Ajustes de acompanhamento para continuar.</p>'}</div>`;
 $('#saveProfile').onclick=()=>{const height=Number($('#heightInput').value),weight=Number($('#weightInput').value);if(height<80||height>250||weight<20||weight>350){alert('Informe altura entre 80 e 250 cm e peso entre 20 e 350 kg.');return;}bodyProfile={height,weight};saveProfile();renderProgress();};
 $('#planWeeks').onchange=()=>{planWeeks=Number($('#planWeeks').value);localStorage.setItem('planWeeksV3',String(planWeeks));renderProgress();};
 const saveWeekly=$('#saveWeeklyWeight');if(saveWeekly)saveWeekly.onclick=()=>{const weight=Number($('#weeklyWeight').value);if(weight<20||weight>350){alert('Informe um peso válido entre 20 e 350 kg.');return;}bodyProfile.weight=weight;saveProfile();weightLog.push({week:weightLog.length+1,weight,date:new Date().toISOString()});localStorage.setItem('weightLogV3',JSON.stringify(weightLog));renderProgress();};
}
applyAppearance();
