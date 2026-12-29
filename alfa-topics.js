/* Revisão por assunto: prompts, pesquisa e agenda pessoal. */
const AlfaTopics=(()=>{
'use strict';
const all=ALFA_TOPICS.flatMap((d,i)=>d.topics.map((t,j)=>({...t,subject:d.subject,id:i+'-'+(j+1),number:j+1})));
const get=id=>all.find(t=>t.id===id);
let query='',discipline='',offset=0;
const title=t=>t.group==='Geral'?t.title:t.group+' — '+t.title;
function prompt(t,minutes=5){
 const guidance=t.subject==='Matemática'?'Mostre a regra ou fórmula, quando aplicar, um cálculo ou exemplo resolvido passo a passo e um erro comum.':t.subject.includes('Direito')||t.subject.includes('Legislação')?'Diferencie regra, exceção e pegadinha. Verifique o texto legal oficial e atualizado; cite somente dispositivos confirmados.':t.subject==='Informática'?'Compare conceitos próximos, apresente exemplos práticos e as diferenças cobradas em prova.':'Explique a definição, aplicação, diferenças entre conceitos e exemplos inéditos.';
 return 'Sou iniciante e estudo para Agente Administrativo da PRF. Faça uma revisão de '+minutes+' minutos, em português simples, do assunto '+title(t)+' (disciplina: '+t.subject+'). '+guidance+' Organize: 1) resumo da teoria em 5 tópicos curtos; 2) 2 exemplos; 3) 3 pegadinhas; 4) 5 flashcards de pergunta e resposta. Depois faça 3 questões inéditas de certo/errado, uma por vez, sem mostrar o gabarito até eu responder. Se eu fornecer o PDF original, use-o como referência e indique as páginas; se não fornecer, use conhecimentos gerais e não afirme ter lido o material. Não reproduza integralmente materiais pagos.';
}
function card(t){return '<article class="card"><div class="rowtop">'+tag(t.subject)+tag('Aula '+t.number)+'</div><h3>'+esc(title(t))+'</h3><div class="actions">'+btn('Prompt da teoria','alfa-topic',t.id,'primary')+btn('Agendar revisão','alfa-topic-plan',t.id)+'</div></article>'}
function results(){const items=all.filter(t=>(!discipline||t.subject===discipline)&&(!query||norm(t.subject+' '+title(t)).includes(norm(query))));offset=Math.max(0,Math.min(offset,Math.max(0,Math.ceil(items.length/24)-1)));const grid=$('#alfa-topic-results');if(!grid)return;grid.innerHTML='<p class="muted">'+items.length+' assuntos encontrados</p><div class="grid two">'+items.slice(offset*24,offset*24+24).map(card).join('')+'</div>'+(items.length>24?'<div class="pagination"><button class="btn" data-act="alfa-topic-prev" '+(!offset?'disabled':'')+'>Anterior</button><span>'+(offset+1)+' / '+Math.ceil(items.length/24)+'</span><button class="btn" data-act="alfa-topic-next" '+((offset+1)*24>=items.length?'disabled':'')+'>Próxima</button></div>':'');}
function render(){
 main.innerHTML=pagehead('Assuntos do AlfaCon','Índice de aulas por matéria, com prompts de teoria e revisão futura.')+
 '<section class="library-hero card"><div><span class="pill green">Catálogo por assunto</span><h2>'+all.length+' aulas catalogadas</h2><p>Selecione um assunto, copie seu prompt de estudo ou agende a revisão. Os títulos foram organizados e normalizados; o texto integral dos PDFs não foi copiado.</p><div class="actions">'+btn('Acesso aos PDFs originais','go','alfacon','secondary')+btn('Minha agenda','go','agenda','primary')+'</div></div><div class="library-stats"><div><strong>553</strong><small>Aulas com PDF indicado</small></div><div><strong>11</strong><small>Categorias com aulas</small></div></div></section>'+
 '<div class="filters"><input type="search" id="alfa-topic-search" placeholder="Buscar assunto, exemplo: morfologia" aria-label="Buscar assunto" value="'+esc(query)+'"><select id="alfa-topic-subject" aria-label="Filtrar disciplina">'+options(ALFA_TOPICS.map(d=>d.subject),discipline,'Todas as matérias')+'</select></div><section id="alfa-topic-results"></section>';
 results();
}
function open(id){
 const t=get(id);if(!t)return;
 openModal('<div class="rowtop">'+tag(t.subject)+tag('Aula '+t.number)+'</div><h2>'+esc(title(t))+'</h2><p class="muted">Prompt autoral baseado no assunto da aula. Para revisar exatamente a apostila, anexe o PDF ao ChatGPT.</p><label>Tempo de leitura<select id="alfa-topic-minutes" class="field" style="width:100%;margin:12px 0"><option value="5">5 minutos</option><option value="10">10 minutos</option><option value="15">15 minutos</option></select></label><textarea id="alfa-topic-prompt" class="field" readonly style="width:100%;min-height:200px">'+esc(prompt(t))+'</textarea><div class="actions" style="margin-top:12px">'+btn('Copiar prompt','alfa-topic-copy','','primary')+'<a id="alfa-chat-link" class="btn primary" href="https://chatgpt.com/?q='+encodeURIComponent(prompt(t))+'" target="_blank" rel="noopener noreferrer">Abrir ChatGPT com prompt ↗</a>'+btn('Agendar revisão','alfa-topic-plan',id)+'</div>');
 $('#alfa-topic-minutes').addEventListener('change',e=>{const value=prompt(t,e.target.value);$('#alfa-topic-prompt').value=value;$('#alfa-chat-link').href='https://chatgpt.com/?q='+encodeURIComponent(value)});
}
// Roteiro pedagógico padrão, disponível para qualquer visitante. Não contém resultados ou marcações de aulas concluídas.
const STARTER=['0-1','0-2','8-1','8-2','10-1','10-2','9-1','9-2','3-1','3-2','0-3','0-4','8-3','8-4','10-3','10-4','9-3','9-4','3-3','3-4','0-5','0-6','8-5','8-6','10-5','10-6','9-5','9-6','0-8','8-7','8-8','8-9','8-10','10-7','9-7','9-8','9-9','9-10','9-11','9-12','9-15','5-2','5-3','5-4','5-5','2-1','2-3','2-4','2-5','2-6','4-2','4-3','4-4','6-1','6-2','6-3','6-4','7-1','7-2','7-3','1-1','1-2'];
const START_KEY='revisao-historico-confirmado-v3';
let initialized=false;
function initialPlan(){
 if(initialized)return;
 try{if(localStorage.getItem(START_KEY)==='yes'){initialized=true;return}}catch{}
 const items=STARTER.map(id=>{const t=get(id);return{id,subject:t.subject,topic:title(t)}});
 const outcome=Planner.registerAlfaHistory(items);
 if(!outcome)return;
 initialized=true;
 try{localStorage.setItem(START_KEY,'yes')}catch{}
 if(outcome.studies||outcome.reviews)toast(outcome.studies+' estudos registrados e '+outcome.reviews+' revisões futuras programadas.');
}
function installSeed(){
 const h=location.hash; if(!h.startsWith('#agenda?alfa=')){initialPlan();return;}
 const raw=h.slice('#agenda?alfa='.length).slice(0,5000);let ids=[];
 for(const part of raw.split(',')){const m=part.match(/^(\d{1,2})-(\d{1,3})$/);if(m&&get(part))ids.push(part);}
 ids=[...new Set(ids)];const items=ids.map(id=>{const t=get(id);return {id,subject:t.subject,topic:title(t)}});
 const outcome=Planner.registerAlfaHistory(items);if(!outcome)return;history.replaceState(null,'',location.pathname+location.search+'#agenda');
 if(outcome.studies||outcome.reviews)toast('Histórico de estudos e revisões futuras registrados neste dispositivo.');
 else if(items.length)toast('Sem duplicar: os assuntos já estão na sua agenda.');
 initialPlan();
}
document.addEventListener('input',e=>{if(e.target.id==='alfa-topic-search'){query=e.target.value;offset=0;results()}});
document.addEventListener('change',e=>{if(e.target.id==='alfa-topic-subject'){discipline=e.target.value;offset=0;results()}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
if(a==='alfa-topic')open(id);
if(a==='alfa-topic-plan'){const t=get(id);if(t)Planner.openAlfa(t.subject,title(t),t.id)}
if(a==='alfa-topic-copy'){const t=$('#alfa-topic-prompt');if(t)try{await navigator.clipboard.writeText(t.value);toast('Prompt copiado!')}catch{t.focus();t.select();toast('Selecione o prompt e copie.')}}
if(a==='alfa-topic-next'){offset++;results();$('#alfa-topic-results')?.scrollIntoView({behavior:'smooth'})}
if(a==='alfa-topic-prev'){offset--;results();$('#alfa-topic-results')?.scrollIntoView({behavior:'smooth'})}
});
return{render,installSeed,open,get};
})();