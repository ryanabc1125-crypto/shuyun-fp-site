const descriptions={鞋类:'新品、细节、穿搭内容统一安排，减少账号来回切换，把上新节奏落实成发布任务。',服装:'围绕款式、面料和搭配整理素材，形成可持续执行的内容安排，让团队清楚每个账号的发布任务。',箱包:'把材质细节、容量展示和使用场景分类组织，统一安排内容发布，记录咨询需求与后续沟通。',腕表:'围绕外观、佩戴和工艺细节组织内容，按计划分发素材，梳理问价客户的需求与跟进记录。'};
document.querySelectorAll('.category').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.category').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});button.classList.add('active');button.setAttribute('aria-pressed','true');const category=button.dataset.category;document.querySelector('#category-label').textContent=category+'运营场景';document.querySelector('#category-description').textContent=descriptions[category];}));
document.querySelectorAll('.category').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));

const form=document.querySelector('#booking-form');
const errorBox=document.querySelector('#form-errors'),issueInput=document.querySelector('#issue');
const meaningful=FormChecks.meaningful;
function invalidateBooking(){document.querySelector('#booking-result').hidden=true;document.querySelector('#whatsapp-booking').href='https://wa.me/8617786370949';document.querySelector('#booking-text').textContent='';}
issueInput.addEventListener('input',()=>{const n=meaningful(issueInput.value).length;document.querySelector('#issue-count').textContent=n+' / 100';});
const industryKnowledgeInput=document.querySelector('#industry-knowledge');industryKnowledgeInput.addEventListener('input',()=>{document.querySelector('#industry-knowledge-count').textContent=meaningful(industryKnowledgeInput.value).length+' / 100';});
form.addEventListener('input',()=>{invalidateBooking();errorBox.hidden=true;form.querySelectorAll('[aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));});
form.addEventListener('change',invalidateBooking);
const purchaseSelect=document.querySelector('#purchase');
function updatePurchaseNotice(){document.querySelector('#purchase-notice').hidden=purchaseSelect.value!=='只考虑免费工具，暂不采购';}
purchaseSelect.addEventListener('change',updatePurchaseNotice);updatePurchaseNotice();
const contactHints={微信:'请填写微信号、绑定的QQ号（纯数字）或手机号。',WhatsApp:'请填写 +国家区号及号码，例如 +8617786370949。',Telegram:'请填写5–32位Telegram用户名（字母开头，可含数字或下划线）。',手机:'请填写11位中国大陆手机号，或带 +国家区号的国际号码。'};
const contactTypeSelect=document.querySelector('#contact-type');contactTypeSelect.addEventListener('change',()=>{document.querySelector('#contact').placeholder=contactHints[contactTypeSelect.value]||'先选择联系渠道';});
const dateInput=document.querySelector('#demo-date'),slotInput=document.querySelector('#demo-slot');
const today=FormChecks.beijingDate();dateInput.min=today;dateInput.max=FormChecks.lastDate();
for(let minutes=600;minutes<=1230;minutes+=30){const value=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');const option=new Option(value,value);slotInput.add(option);}
function updateSlots(){Array.from(slotInput.options).forEach(option=>{if(option.value)option.disabled=!!FormChecks.time(dateInput.value,option.value);});if(slotInput.selectedOptions[0]?.disabled)slotInput.value='';}
dateInput.addEventListener('change',updateSlots);
form.addEventListener('submit',event=>{
 event.preventDefault();invalidateBooking();const values=new FormData(form),categories=values.getAll('category'),errors=[];
 const fail=(id,message)=>{errors.push(message);const el=document.getElementById(id);if(el)el.setAttribute('aria-invalid','true');};
 form.querySelectorAll('[aria-invalid="true"]').forEach(el=>el.removeAttribute('aria-invalid'));
 if(!categories.length)fail('category-fieldset','请选择至少一个主营品类。');
 if(!values.get('purchase'))fail('purchase','请选择付费评估意愿。');
 const issue=values.get('issue').trim(),contact=values.get('contact').trim(),industryKnowledge=values.get('industryKnowledge').trim();
 const issueError=FormChecks.issue(issue);if(issueError)fail('issue',issueError);
 const industryError=FormChecks.industry(industryKnowledge,categories);if(industryError)fail('industry-knowledge',industryError);
 const contactType=values.get('contactType');if(!contactType)fail('contact-type','请选择联系渠道。');else if(!FormChecks.contact(contactType,contact))fail('contact',contactHints[contactType]);
 const customerName=values.get('customerName').trim(),email=values.get('email').trim(),company=values.get('company').trim(),extra=values.get('contactExtra').trim(),extraType=values.get('contactExtraType');
 if(!customerName||customerName.length>40)fail('customer-name','请填写姓名或方便称呼的名字（最多40字）。');
 if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))fail('email','请检查邮箱格式，或留空暂不填写。');
 if(extra&&!extraType)fail('contact-extra-type','请选择备用联系方式的渠道。');
 else if(extra&&!FormChecks.contact(extraType,extra))fail('contact-extra','备用联系方式：'+contactHints[extraType]);
 if(extraType&&!extra)fail('contact-extra','请填写备用账号，或清空备用渠道。');
 const date=values.get('demoDate'),slot=values.get('demoSlot');
 const timeError=FormChecks.time(date,slot);if(timeError)fail(!date?'demo-date':'demo-slot',timeError);
 const time=date+' '+slot+'（北京时间 UTC+8）';
 if(values.get('purchase')==='只考虑免费工具，暂不采购')fail('purchase','如果只考虑免费工具，我们将不联系您。数云智控为付费软件。');
 if(errors.length){errorBox.replaceChildren();const heading=document.createElement('strong');heading.textContent='请完善以下信息后再预约';const list=document.createElement('ul');errors.forEach(message=>{const li=document.createElement('li');li.textContent=message;list.appendChild(li);});errorBox.append(heading,list);errorBox.hidden=false;errorBox.focus();return;}
 errorBox.hidden=true;
 const text=['数云智控｜实机演示预约','姓名 / 称呼：'+customerName,'公司：'+(company||'未填写'),'邮箱：'+(email||'未填写'),'主营品类：'+categories.join('、'),'获客难题：'+issue,'采购意愿：'+values.get('purchase'),'联系方式：'+contactType+' '+contact,'备用联系方式：'+(extra?extraType+' '+extra:'未填写'),'复刻品类与经营情况：'+industryKnowledge,'方便演示时间：'+time,'以上为客户自填，需业务经理确认。'].join('\n');
 document.querySelector('#booking-text').textContent=text;document.querySelector('#whatsapp-booking').href='https://wa.me/8617786370949?text='+encodeURIComponent(text);document.querySelector('#booking-result').hidden=false;document.querySelector('#copy-status').textContent='';document.querySelector('#booking-result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});
});
document.querySelector('#copy-booking').addEventListener('click',async()=>{const text=document.querySelector('#booking-text').textContent;try{await navigator.clipboard.writeText(text);document.querySelector('#copy-status').textContent='已复制，请发送给业务经理确认。';}catch{const range=document.createRange();range.selectNodeContents(document.querySelector('#booking-text'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);document.querySelector('#copy-status').textContent='已选中预约信息，请手动复制。';}});

document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const value=button.dataset.copy;const scope=button.closest('.contact-panel, #booking-result, .footer-contact');const status=scope.querySelector('.contact-feedback');try{await navigator.clipboard.writeText(value);status.textContent='已复制：'+value;button.setAttribute('aria-label','已复制 '+value);}catch{status.textContent='请长按或选中复制：'+value;let field=scope.querySelector('.manual-copy');if(!field){field=document.createElement('input');field.className='manual-copy';field.readOnly=true;field.setAttribute('aria-label','待复制的联系方式');scope.appendChild(field);}field.value=value;field.focus();field.select();}}));

// All motion is optional; page content and contact actions work without autoplay.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=reduceMotion.matches;

document.body.classList.toggle('motion-paused',motionPaused);
reduceMotion.addEventListener('change',e=>{motionPaused=e.matches;document.body.classList.toggle('motion-paused',motionPaused);});
const scenarioTabs=Array.from(document.querySelectorAll('[data-scenario]'));
function selectScenario(button){scenarioTabs.forEach(tab=>{const selected=tab===button;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=!selected;});}
scenarioTabs.forEach((button,index)=>{button.addEventListener('click',()=>selectScenario(button));button.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(index+1)%scenarioTabs.length;else if(event.key==='ArrowLeft')next=(index+scenarioTabs.length-1)%scenarioTabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=scenarioTabs.length-1;else return;event.preventDefault();selectScenario(scenarioTabs[next]);scenarioTabs[next].focus();});});
const revealTargets=document.querySelectorAll('.section-top,.category,.category-detail,.problem-title,.problem-list article,.steps article,.booking-copy,.faq-list');
if(!reduceMotion.matches){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.07,rootMargin:'0px 0px -25px 0px'});revealTargets.forEach((el,i)=>{el.classList.add('reveal-ready');el.style.setProperty('--reveal-delay',((el.matches('.category,.steps article')?i%3:0)*70)+'ms');revealObserver.observe(el);});}
document.querySelectorAll('.category').forEach(b=>b.addEventListener('click',()=>{const detail=document.querySelector('.category-detail');detail.classList.remove('updated');requestAnimationFrame(()=>detail.classList.add('updated'));}));
const hero=document.querySelector('.hero-visual'),heroImg=hero.querySelector('img');const heroNames={shoes:'鞋类产品品类场景',fashion:'服装品类场景',bag:'箱包产品品类场景',watch:'腕表产品品类场景'};let heroTimer;
document.querySelectorAll('[data-hero]').forEach(button=>button.addEventListener('click',()=>{clearTimeout(heroTimer);document.querySelectorAll('[data-hero]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});const key=button.dataset.hero;const swap=()=>{heroImg.src='assets/'+key+'.jpg';heroImg.alt=heroNames[key];hero.classList.remove('changing');};if(motionPaused){swap();}else{hero.classList.add('changing');heroTimer=setTimeout(swap,220);}}));
if(matchMedia('(pointer:fine)').matches){hero.addEventListener('pointermove',e=>{if(motionPaused)return;const box=hero.getBoundingClientRect();hero.style.setProperty('--pointer-x',((e.clientX-box.left)/box.width*100)+'%');hero.style.setProperty('--pointer-y',((e.clientY-box.top)/box.height*100)+'%');});}
let scrollPending=false;function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.transform='scaleX('+(max>0?scrollY/max:0)+')';document.querySelector('header').classList.toggle('scrolled',scrollY>35);scrollPending=false;}addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('header nav a').forEach(a=>{const current=a.getAttribute('href')==='#'+entry.target.id;a.classList.toggle('current',current);if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('#industries,#solution,#customer-case,#workflow,#faq').forEach(el=>navObserver.observe(el));
document.querySelectorAll('.contact-card[data-copy]').forEach(b=>b.addEventListener('click',()=>{b.classList.remove('copied');requestAnimationFrame(()=>b.classList.add('copied'));}));


