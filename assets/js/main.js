
document.querySelectorAll('.burger').forEach(b=>{b.setAttribute('aria-expanded','false');b.addEventListener('click',()=>b.setAttribute('aria-expanded',document.querySelector('.pillnav').classList.toggle('open')))});
document.querySelectorAll('[data-tabs]').forEach(t=>{const btns=t.querySelectorAll('button');btns.forEach(btn=>btn.addEventListener('click',()=>{btns.forEach(x=>x.classList.remove('on'));btn.classList.add('on');const f=btn.dataset.filter;document.querySelectorAll('[data-cat]').forEach(c=>{c.style.display=(f==='all'||c.dataset.cat===f)?'':'none'})}))});
function num(v){if(v==null)return NaN;const x=String(v).trim().replace(',','.');return /^([0-9]+([.][0-9]*)?|[.][0-9]+)$/.test(x)&&Number(x)<=1e9?Number(x):NaN}
function fmt(n,d){return n.toLocaleString(document.documentElement.lang==='es'?'es':'en-US',{maximumFractionDigits:d==null?2:d,minimumFractionDigits:0})}
document.querySelectorAll('form.calc').forEach(form=>{
 const out=form.querySelector('.result'),es=document.documentElement.lang==='es';
 const T=es?{bad:'Revisa los valores: deben ser números válidos y el total mayor que cero.',reset:'Reiniciar'}:{bad:'Check the values: they must be valid numbers and the total must be above zero.',reset:'Reset'};
 function val(name){const el=form.querySelector('[name="'+name+'"]');return el?num(el.value):NaN}
 function rows(a,b){let s=0,w=0,ok=false;form.querySelectorAll('.pair').forEach(p=>{const x=num(p.querySelector('[data-a]').value),y=num(p.querySelector('[data-b]').value);if(!p.querySelector('[data-b]').value.trim()&&(form.dataset.calc==='gpa'||!p.querySelector('[data-a]').value.trim()))return;
 if(!isFinite(x)||!isFinite(y)||y<=0||x>(form.dataset.calc==='gpa'?4:100)) throw Error(es?'Completa cada fila con una nota válida y un peso o crédito positivo.':'Complete each row with a valid score and positive weight or credits.');
 {s+=x*y;w+=y;ok=true}});return ok&&w>0?{s:s,w:w}:null}
 function calc(){
  const kind=form.dataset.calc;let html='';
  try{
   if(kind==='attendance'){const A=val('attended'),Tt=val('total'),r=val('target')/100;
    if(!Number.isInteger(A)||!Number.isInteger(Tt))throw Error(es?"Usa números enteros para las clases.":"Enter whole class counts.");if(!(Tt>0&&A>=0&&A<=Tt&&r>0&&r<=1))throw 0;
    const pct=A/Tt*100;let extra='';
    if(r===1&&A<Tt){extra=es?'No puedes recuperar el 100% después de una falta.':'After an absence you cannot reach exactly 100% by attending more classes.'}
    else if(r>=1){extra=es?'Con una meta del 100% no puedes faltar a ninguna clase más.':'With a 100% target you cannot miss any more classes.'}
    else if(pct+1e-10>=r*100){const miss=Math.max(0,Math.floor(A/r-Tt+1e-9));extra=es?`Puedes faltar a <b>${miss}</b> clase(s) más y seguir en o sobre tu meta.`:`You can miss <b>${miss}</b> more class(es) and stay at or above your target.`}
    else{const need=Math.max(0,Math.ceil((r*Tt-A)/(1-r)-1e-9));extra=es?`Necesitas asistir a las próximas <b>${need}</b> clase(s) seguidas para llegar a tu meta.`:`You need to attend the next <b>${need}</b> class(es) in a row to reach your target.`}
    html=(es?'Tu asistencia es ':'Your attendance is ')+`<b>${fmt(pct)}%</b><br>`+extra;}
   else if(kind==='grade'){const e=val('earned'),p=val('possible');if(!(p>0&&e>=0&&e<=p))throw 0;
    const pct=e/p*100;const scale=form.querySelector('[name="scale"]')?.value||"100";const letter=pct>=90?'A':pct>=80?'B':pct>=70?'C':pct>=60?'D':'F';html=(es?'Tu nota es ':'Your grade is ')+`<b>${fmt(pct)}%</b> ${scale==='letter'?'('+letter+')':scale==='100'?'':'('+fmt(pct*Number(scale)/100)+' / '+scale+')'}<br>`+(es?`Obtuviste ${fmt(e)} de ${fmt(p)} puntos; perdiste ${fmt(Math.max(0,p-e))} punto(s).`:`You earned ${fmt(e)} of ${fmt(p)} points; you lost ${fmt(Math.max(0,p-e))} point(s).`);}
   else if(kind==='final'){const c=val('current'),t=val('target'),w=val('weight')/100;if(!(c>=0&&c<=100&&t>=0&&t<=100&&w>0&&w<=1))throw 0;
    const need=(t-c*(1-w))/w;html=(es?'Necesitas en el examen final: ':'You need on the final: ')+`<b>${fmt(Math.max(0,need))}%</b><br>`+(need>100+1e-9?(es?'Eso supera el 100%, así que la meta ya no es alcanzable solo con este examen. Ajusta la meta o pregunta por crédito extra.':'That is above 100%, so the target is no longer reachable with this exam alone. Adjust the target or ask about extra credit.'):need<=0?(es?'Ya alcanzaste tu meta incluso con 0 en el final.':'You have already secured your target even with 0 on the final.'):(es?'Es alcanzable. Planifica tu estudio según el peso del examen.':'That is reachable. Plan your revision around the exam weight.'));}
   else if(kind==='weighted'){const r=rows();if(!r)throw 0;html=(es?'Tu promedio ponderado es ':'Your weighted average is ')+`<b>${fmt(r.s/r.w)}</b><br>`+(es?`Peso total usado: ${fmt(r.w)}.`:`Total weight used: ${fmt(r.w)}.`);}
   else if(kind==='gpa'){const r=rows();if(!r)throw 0;let extra='';const pg=val('prior_gpa'),pc=val('prior_credits');
    if(['prior_gpa','prior_credits'].some(k=>form.querySelector('[name="'+k+'"]').value.trim())&&!(pg>=0&&pg<=4&&pc>0)) throw Error(es?'Introduce un GPA de 0 a 4 y créditos positivos, o deja ambos en blanco.':'Enter a prior GPA from 0 to 4 and positive credits, or clear both fields.');
    if(isFinite(pg)&&isFinite(pc)&&pc>0){const cum=(r.s+pg*pc)/(r.w+pc);extra='<br>'+(es?'GPA acumulado con periodos anteriores: ':'Cumulative GPA including prior terms: ')+`<b>${fmt(cum)}</b>`}
    html=(es?'Tu GPA del periodo es ':'Your term GPA is ')+`<b>${fmt(r.s/r.w)}</b><br>`+(es?`Créditos totales: ${fmt(r.w)}.`:`Total credits: ${fmt(r.w)}.`)+extra;}
  }catch(e){html='<span class="err">'+(e.message||T.bad)+'</span>'}
  out.innerHTML=html;
  if(kind==='attendance'&&!out.querySelector?.('.err')&&out.insertAdjacentHTML)out.insertAdjacentHTML('beforeend','<progress aria-label="'+(es?'Asistencia':'Attendance')+'" max="100" value="'+(val('attended')/val('total')*100)+'"></progress>');
 }
 form.addEventListener('input',calc);form.addEventListener('submit',e=>e.preventDefault());
 form.querySelector('[data-reset]').addEventListener('click',()=>{form.querySelectorAll('.added').forEach(row=>row.remove());form.reset();calc()});
 const cp=form.querySelector('[data-copy]');if(cp)cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(out.innerText);cp.textContent=es?'¡Copiado!':'Copied!'}catch{cp.textContent=es?'Copia manualmente':'Copy manually'};setTimeout(()=>cp.textContent=es?'Copiar resultado':'Copy result',1600)});
 const pr=form.querySelector('[data-print]');if(pr)pr.addEventListener('click',()=>window.print());
 const add=form.querySelector('[data-add]');
 if(add){const less=document.createElement('button');less.type='button';less.className='btn ghost';less.textContent=es?'Quitar última fila':'Remove last row';less.onclick=()=>{const rows=form.querySelectorAll('.pair:not([hidden])');if(rows.length>1){const row=rows[rows.length-1];if(row.classList.contains('added'))row.remove();else{row.querySelectorAll('input').forEach(i=>i.value='');row.hidden=true;row.style.display='none'}calc()}};add.after(less);form.addEventListener('reset',()=>form.querySelectorAll('.pair').forEach(r=>{r.hidden=false;r.style.display=''}))}
 if(add)add.addEventListener('click',()=>{const hidden=form.querySelector('.pair[hidden]');if(hidden){hidden.hidden=false;hidden.style.display='';hidden.querySelector('select,input').focus();return}const pairs=form.querySelectorAll('.pair');const clone=pairs[pairs.length-1].cloneNode(true);clone.querySelectorAll('input').forEach(i=>i.value='');clone.classList.add('added');clone.querySelectorAll('label').forEach(label=>label.firstChild.textContent=label.firstChild.textContent.replace(/\d+$/,pairs.length+1));pairs[pairs.length-1].after(clone);clone.querySelector('input,select').focus();calc()});
 calc();
});
const sInput=document.querySelector('[data-search-input]');
if(sInput){const list=document.querySelector('[data-search-list]');const q=new URLSearchParams(location.search).get('q')||'';sInput.value=q;
 function render(){const clean=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const words=clean(sInput.value).split(' ').filter(w=>!['de','the','in','para','en','a'].includes(w));const spanish=document.documentElement.lang==='es';
 const hits=window.SEARCH_INDEX.filter(i=>words.every(w=>clean(i.t+' '+i.d+' '+i.u).includes(w))).sort((a,b)=>rank(b)-rank(a));
 function rank(i){return (spanish===i.u.startsWith('es/')?10:0)+words.filter(w=>clean(i.t).includes(w)).length*2+(i.u.split('/').length> (i.u.startsWith('es/')?3:2)?1:0)}
  list.innerHTML=hits.length?hits.map(i=>`<div class="card"><span class="tag">${i.c}</span><h3><a href="${document.documentElement.lang==='es'?'../../':'../'}${i.u}">${i.t}</a></h3><p>${i.d}</p></div>`).join(''):'<p>'+(document.documentElement.lang==='es'?'Sin resultados. Prueba con otra palabra.':'No results. Try another word.')+'</p>'}
 sInput.addEventListener('input',render);render();}
