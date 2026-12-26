
document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>document.querySelector('.pillnav').classList.toggle('open')));
document.querySelectorAll('[data-tabs]').forEach(t=>{const btns=t.querySelectorAll('button');btns.forEach(btn=>btn.addEventListener('click',()=>{btns.forEach(x=>x.classList.remove('on'));btn.classList.add('on');const f=btn.dataset.filter;document.querySelectorAll('[data-cat]').forEach(c=>{c.style.display=(f==='all'||c.dataset.cat===f)?'':'none'})}))});
function num(v){if(v==null)return NaN;return parseFloat(String(v).replace(',','.'))}
function fmt(n,d){return n.toLocaleString(document.documentElement.lang==='es'?'es':'en-US',{maximumFractionDigits:d==null?2:d,minimumFractionDigits:0})}
document.querySelectorAll('form.calc').forEach(form=>{
 const out=form.querySelector('.result'),es=document.documentElement.lang==='es';
 const T=es?{bad:'Revisa los valores: deben ser números válidos y el total mayor que cero.',reset:'Reiniciar'}:{bad:'Check the values: they must be valid numbers and the total must be above zero.',reset:'Reset'};
 function val(name){const el=form.querySelector('[name="'+name+'"]');return el?num(el.value):NaN}
 function rows(a,b){let s=0,w=0,ok=false;form.querySelectorAll('.pair').forEach(p=>{const x=num(p.querySelector('[data-a]').value),y=num(p.querySelector('[data-b]').value);if(isFinite(x)&&isFinite(y)){s+=x*y;w+=y;ok=true}});return ok&&w>0?{s:s,w:w}:null}
 function calc(){
  const kind=form.dataset.calc;let html='';
  try{
   if(kind==='attendance'){const A=val('attended'),Tt=val('total'),r=val('target')/100;
    if(!(Tt>0&&A>=0&&A<=Tt&&r>0&&r<=1))throw 0;
    const pct=A/Tt*100;let extra='';
    if(r>=1){extra=es?'Con una meta del 100% no puedes faltar a ninguna clase más.':'With a 100% target you cannot miss any more classes.'}
    else if(pct>=r*100){const miss=Math.max(0,Math.floor(A/r-Tt));extra=es?`Puedes faltar a <b>${miss}</b> clase(s) más y seguir en o sobre tu meta.`:`You can miss <b>${miss}</b> more class(es) and stay at or above your target.`}
    else{const need=Math.max(0,Math.ceil((r*Tt-A)/(1-r)));extra=es?`Necesitas asistir a las próximas <b>${need}</b> clase(s) seguidas para llegar a tu meta.`:`You need to attend the next <b>${need}</b> class(es) in a row to reach your target.`}
    html=(es?'Tu asistencia es ':'Your attendance is ')+`<b>${fmt(pct)}%</b><br>`+extra;}
   else if(kind==='grade'){const e=val('earned'),p=val('possible');if(!(p>0&&e>=0))throw 0;
    const pct=e/p*100;const letter=pct>=90?'A':pct>=80?'B':pct>=70?'C':pct>=60?'D':'F';html=(es?'Tu nota es ':'Your grade is ')+`<b>${fmt(pct)}%</b> (${letter})<br>`+(es?`Obtuviste ${fmt(e)} de ${fmt(p)} puntos; perdiste ${fmt(Math.max(0,p-e))} punto(s).`:`You earned ${fmt(e)} of ${fmt(p)} points; you lost ${fmt(Math.max(0,p-e))} point(s).`);}
   else if(kind==='final'){const c=val('current'),t=val('target'),w=val('weight')/100;if(!(isFinite(c)&&isFinite(t)&&w>0&&w<=1))throw 0;
    const need=(t-c*(1-w))/w;html=(es?'Necesitas en el examen final: ':'You need on the final: ')+`<b>${fmt(need)}%</b><br>`+(need>100?(es?'Eso supera el 100%, así que la meta ya no es alcanzable solo con este examen. Ajusta la meta o pregunta por crédito extra.':'That is above 100%, so the target is no longer reachable with this exam alone. Adjust the target or ask about extra credit.'):need<=0?(es?'Ya alcanzaste tu meta incluso con 0 en el final.':'You have already secured your target even with 0 on the final.'):(es?'Es alcanzable. Planifica tu estudio según el peso del examen.':'That is reachable. Plan your revision around the exam weight.'));}
   else if(kind==='weighted'){const r=rows();if(!r)throw 0;html=(es?'Tu promedio ponderado es ':'Your weighted average is ')+`<b>${fmt(r.s/r.w)}</b><br>`+(es?`Peso total usado: ${fmt(r.w)}.`:`Total weight used: ${fmt(r.w)}.`);}
   else if(kind==='gpa'){const r=rows();if(!r)throw 0;let extra='';const pg=val('prior_gpa'),pc=val('prior_credits');
    if(isFinite(pg)&&isFinite(pc)&&pc>0){const cum=(r.s+pg*pc)/(r.w+pc);extra='<br>'+(es?'GPA acumulado con periodos anteriores: ':'Cumulative GPA including prior terms: ')+`<b>${fmt(cum)}</b>`}
    html=(es?'Tu GPA del periodo es ':'Your term GPA is ')+`<b>${fmt(r.s/r.w)}</b><br>`+(es?`Créditos totales: ${fmt(r.w)}.`:`Total credits: ${fmt(r.w)}.`)+extra;}
  }catch(e){html='<span class="err">'+T.bad+'</span>'}
  out.innerHTML=html;
 }
 form.addEventListener('input',calc);
 form.querySelector('[data-reset]').addEventListener('click',()=>{form.reset();calc()});
 const cp=form.querySelector('[data-copy]');if(cp)cp.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(out.innerText);cp.textContent=es?'¡Copiado!':'Copied!';setTimeout(()=>cp.textContent=es?'Copiar resultado':'Copy result',1600)});
 const pr=form.querySelector('[data-print]');if(pr)pr.addEventListener('click',()=>window.print());
 const add=form.querySelector('[data-add]');
 if(add)add.addEventListener('click',()=>{const pairs=form.querySelectorAll('.pair');const clone=pairs[pairs.length-1].cloneNode(true);clone.querySelectorAll('input').forEach(i=>i.value='');pairs[pairs.length-1].after(clone);calc()});
 calc();
});
const sInput=document.querySelector('[data-search-input]');
if(sInput){const list=document.querySelector('[data-search-list]');const q=new URLSearchParams(location.search).get('q')||'';sInput.value=q;
 function render(){const needle=sInput.value.trim().toLowerCase();const hits=window.SEARCH_INDEX.filter(i=>!needle||(i.t+' '+i.d).toLowerCase().includes(needle));
  list.innerHTML=hits.length?hits.map(i=>`<div class="card"><span class="tag">${i.c}</span><h3><a href="../${i.u}">${i.t}</a></h3><p>${i.d}</p></div>`).join(''):'<p>'+(document.documentElement.lang==='es'?'Sin resultados. Prueba con otra palabra.':'No results. Try another word.')+'</p>'}
 sInput.addEventListener('input',render);render();}
