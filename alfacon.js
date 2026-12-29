/* Catálogo de acesso ao curso AlfaCon: somente links autenticados, sem PDFs ou credenciais. */
const AlfaCon = (() => {
  'use strict';
  const base='https://aluno.alfaconcursos.com.br';
  const course='b5364959-795e-4000-ae33-deb5ee0e777b';
  const materias=[
    ['Direito Administrativo',144,'8661503e-c0e3-4021-bc21-b2404146bd99',26],
    ['Matemática',107,'3f8e1f80-fc9e-466e-9f20-9b719f540535',19],
    ['Informática',101,'efc7194b-f111-4f61-8a17-9b30d76b752f',18],
    ['Direito Constitucional',82,'81fd2343-fdf1-4702-86d5-78bc053f5fde',15],
    ['Língua Portuguesa',62,'b5b9ead6-2bec-4024-8877-949945132de0',11],
    ['Noções de Administração',26,'20d808ef-1790-46d5-b3cc-dd9cb030281a',5],
    ['Legislação Especial',16,'5070a20a-0452-4470-8d46-d5a99f0cbb81',3],
    ['Redação de Correspondências Oficiais',7,'09ee55d4-ea62-46c1-b82a-c1583f565c1f',1],
    ['Noções de Arquivologia',5,'faa28111-f3ad-4e50-9f6d-7c137a3597ca',1],
    ['Legislação Relativa à PRF',5,'338dd3c1-4844-4b3a-8584-9128927dc462',1],
    ['Simulados PRF – Agente Adm.',2,'8923a5c3-995f-4d24-992d-532eb7728f9c',0],
    ['Plano de Estudos – Mentoria',0,'b1221390-f327-4c56-a70d-166adc4da4a7',0]
  ];
  const url=(path)=>base+path;
  const link=(title,path,cls='secondary')=>'<a class="btn '+cls+'" href="'+esc(url(path))+'" target="_blank" rel="noopener noreferrer">'+esc(title)+' ↗</a>';
  const pathFor=m=>'/aulas?curso='+course+'&disciplina='+m[2];
  const total=materias.reduce((a,m)=>a+m[1],0);
  const makePrompt=(subject,topic,mode='5')=> 'Atue como meu professor de concursos para PRF – Agente Administrativo. Quero uma revisão de '+mode+' minutos de '+subject+' — '+topic+'. Use linguagem simples, para iniciante. Apresente os conceitos essenciais, exemplos curtos, pegadinhas e uma técnica de memorização. Ao final, dê 3 questões inéditas no estilo da banca, sem revelar as respostas até eu responder. Se eu anexar um PDF do AlfaCon, baseie-se nele; se não anexar, não finja ter lido o material. Não invente citações, leis ou questões reais.';
  function card(m){return '<article class="card"><div class="rowtop">'+tag('AlfaCon')+(m[3]?tag('Peso no plano: '+m[3]+'%'):'')+'</div><h3>'+esc(m[0])+'</h3><p>'+m[1]+' '+(m[1]===1?'aula':'aulas')+' no curso. Consulte os PDFs disponíveis em cada aula.</p><div class="actions">'+link('Abrir disciplina',pathFor(m),'primary')+btn('Revisar com ChatGPT','alfa-prompt',m[2])+btn('Agendar','alfa-plan',m[2])+'</div></article>'}
  function render(){
    main.innerHTML=pagehead('AlfaCon','Seu curso PRF – Agente Administrativo em um só índice de revisão.')+
      '<section class="library-hero card"><div><span class="pill green">Acesso na origem</span><h2>'+total+' aulas organizadas</h2><p>Entre no AlfaCon para ler os PDFs disponíveis nas aulas. Nenhum arquivo pago ou senha é copiado para o GitHub.</p></div><div class="library-stats"><div><strong>'+materias.length+'</strong><small>Categorias</small></div><div><strong>20.639</strong><small>Questões no banco*</small></div></div></section>'+
      '<section class="section card"><h2>Atalhos do curso</h2><div class="actions">'+btn('Todos os assuntos e prompts','go','assuntos','primary')+link('Todos os materiais','/aulas/materiais?curso='+course)+link('Banco de questões','/praticar')+link('Revisar erros e flashcards','/praticar/revisar')+link('Todas as aulas','/aulas')+'</div><p class="muted" style="margin:12px 0 0">*Quantidade informada pelo AlfaCon em 29/12/2026. Aulas não equivalem necessariamente a arquivos PDF.</p></section>'+
      '<section class="section"><div class="section-head"><div><h2>Por matéria</h2><p>Ordenadas pelo peso informado no seu curso.</p></div></div><div class="filters"><input id="alfa-search" type="search" placeholder="Buscar matéria" aria-label="Buscar matéria"></div><div class="grid two" id="alfa-grid">'+materias.map(card).join('')+'</div></section>';
  }
  function showPrompt(m){
    openModal('<div class="rowtop">'+tag('AlfaCon')+'</div><h2>Revisão de '+esc(m[0])+'</h2><p class="muted">Escolha o assunto do PDF que está lendo. Você pode levar o material ao ChatGPT se quiser uma revisão baseada nele.</p><label>Assunto<input class="field" id="alfa-topic" style="width:100%;margin:12px 0" maxlength="180" placeholder="Ex.: Morfologia, crase, conectivos" value="'+esc(m[0])+'"></label><label>Tempo de revisão<select id="alfa-time" class="field" style="width:100%;margin:12px 0"><option value="5">5 minutos – almoço</option><option value="10">10 minutos – antes de dormir</option><option value="15">15 minutos – aprofundar</option></select></label><textarea class="field" id="alfa-prompt-text" readonly style="width:100%;min-height:190px">'+esc(makePrompt(m[0],m[0]))+'</textarea><div class="actions" style="margin-top:16px">'+btn('Copiar prompt','alfa-copy','','primary')+'<a class="btn secondary" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Abrir ChatGPT ↗</a></div>');
    const update=()=>{$('#alfa-prompt-text').value=makePrompt(m[0],$('#alfa-topic').value.trim()||m[0],$('#alfa-time').value)};
    $('#alfa-topic').addEventListener('input',update);$('#alfa-time').addEventListener('change',update)
  }
  document.addEventListener('input',e=>{if(e.target.id==='alfa-search'){const q=norm(e.target.value);$('#alfa-grid').innerHTML=materias.filter(m=>norm(m[0]).includes(q)).map(card).join('')||'<p class="muted">Nenhuma matéria encontrada.</p>'}});
  document.addEventListener('click',async e=>{const el=e.target.closest('[data-act]');if(!el)return;const m=materias.find(x=>x[2]===el.dataset.id);
    if(el.dataset.act==='alfa-prompt'&&m)showPrompt(m);
    if(el.dataset.act==='alfa-plan'&&m)Planner.openAlfa(m[0]);
    if(el.dataset.act==='alfa-copy'){const t=$('#alfa-prompt-text');if(!t)return;try{await navigator.clipboard.writeText(t.value);toast('Prompt copiado!')}catch{t.focus();t.select();toast('Selecione e copie o prompt.')}}});
  return{render,pdfLink(subject){const m=materias.find(x=>x[0]===subject);return url(m?pathFor(m):'/aulas/materiais?curso='+course)},materialsLink(){return url('/aulas/materiais?curso='+course)}};
})();