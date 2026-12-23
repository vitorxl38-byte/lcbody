/* Edite este número, as coleções e os serviços para atualizar o site. */
const WHATSAPP = '5531997952610';
const catalog = [
  { id:'titanio', category:'piercing', label:'Piercings', title:'Piercings em titânio', image:'assets/piercings.jpg', alt:'Piercings delicados dourados em exposição', description:'Peças delicadas para expressar sua personalidade. Consulte modelos e materiais com a LC.', message:'Olá, Lourena! Vim pelo catálogo da LC e gostaria de saber quais piercings em titânio estão disponíveis, os modelos e os valores.' },
  { id:'brincos', category:'semijoias', label:'Semijoias', title:'Brincos & argolas', image:'assets/brincos.jpg', alt:'Brincos dourados apresentados em suporte de joias', description:'Do brilho discreto às argolas de destaque. Conheça as opções de brincos e argolas.', message:'Olá, Lourena! Vim pelo catálogo da LC e gostaria de consultar os modelos disponíveis de brincos e argolas, além dos valores.' },
  { id:'semijoias', category:'semijoias', label:'Semijoias', title:'Colares & delicadezas', image:'assets/semijoias.jpg', alt:'Colar dourado e acessórios em cenário champagne', description:'Um toque de elegância para complementar seu estilo no dia a dia ou em ocasiões especiais.', message:'Olá, Lourena! Vim pelo catálogo da LC e gostaria de conhecer as opções de colares e outras semijoias disponíveis e seus valores.' }
];
const services = [
  { title:'Perfurações com técnicas avançadas', description:'Consulte as opções de piercings e perfurações.', message:'Olá, Lourena! Quero saber mais sobre as perfurações realizadas pela LC e agendar uma avaliação.' },
  { title:'Furo humanizado em bebê', description:'Converse sobre o atendimento, requisitos e orientações.', message:'Olá, Lourena! Gostaria de informações sobre o furo humanizado em bebê, orientações e disponibilidade de horário.' },
  { title:'Atendimento para granuloma', description:'Tire suas dúvidas e solicite uma avaliação.', message:'Olá, Lourena! Gostaria de saber como funciona a avaliação para granuloma e consultar a disponibilidade.' },
  { title:'Reconstrução do lóbulo (lobuloplastia)', description:'Solicite informações e avaliação individual.', message:'Olá, Lourena! Gostaria de informações sobre reconstrução do lóbulo (lobuloplastia) e como agendar uma avaliação.' }
];
const createWhatsApp = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const makeLink = (a, message) => { a.href=createWhatsApp(message); a.target='_blank'; a.rel='noopener noreferrer'; };
document.querySelectorAll('.wa-link').forEach(a=>makeLink(a,a.dataset.message));
document.getElementById('year').textContent = new Date().getFullYear();
const grid = document.getElementById('catalog-grid');
const search = document.getElementById('catalog-search');
const filters = [...document.querySelectorAll('.filter')];
let filter = 'all';
const normalize = s => s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function renderCatalog(){
  const q = normalize(search.value.trim());
  const items = catalog.filter(item=>(filter==='all'||item.category===filter)&&normalize(`${item.title} ${item.description} ${item.label}`).includes(q));
  grid.replaceChildren();
  if (!items.length){ const empty=document.createElement('p');empty.className='empty-state';empty.textContent='Nenhuma coleção encontrada. Tente outro termo ou selecione “Todas”.';grid.append(empty);return; }
  items.forEach(item=>{
    const card=document.createElement('article');card.className='catalog-card';
    card.innerHTML=`<div class="catalog-image"><img src="${item.image}" alt="${item.alt}" loading="lazy" /><span class="image-label">Imagem ilustrativa</span></div><div class="card-content"><span class="card-tag">${item.label}</span><h3>${item.title}</h3><p>${item.description}</p><a class="text-link" aria-label="Consultar ${item.title} pelo WhatsApp">Consultar opções <span aria-hidden="true">↗</span></a></div>`;
    makeLink(card.querySelector('a'),item.message);grid.append(card);
  });
}
filters.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderCatalog();}));
search.addEventListener('input',renderCatalog);renderCatalog();
const serviceList=document.getElementById('service-list');
services.forEach(service=>{const a=document.createElement('a');a.className='service-item';a.innerHTML=`<span class="service-info"><h3>${service.title}</h3><p>${service.description}</p></span><span class="service-arrow" aria-hidden="true">↗</span>`;a.setAttribute('aria-label',`Consultar ${service.title} pelo WhatsApp`);makeLink(a,service.message);serviceList.append(a);});
const booking = document.getElementById('booking-form');
const serviceSelect=document.getElementById('booking-service');
[...services.map(s=>s.title),'Consulta de joias e piercings','Outro atendimento'].forEach(title=>{const opt=document.createElement('option');opt.value=title;opt.textContent=title;serviceSelect.append(opt);});
booking.addEventListener('submit',event=>{event.preventDefault();if(!booking.reportValidity())return;const name=document.getElementById('customer-name').value.trim();const service=serviceSelect.value;const note=document.getElementById('booking-note').value.trim();if(!name){document.getElementById('customer-name').focus();return;}const message=`Olá, Lourena! Meu nome é ${name}. Vim pelo site da LC e gostaria de solicitar um agendamento.\n\nServiço: ${service}${note?`\nObservação: ${note}`:''}\n\nVocê poderia me informar os horários disponíveis e como confirmar o agendamento?`;window.open(createWhatsApp(message),'_blank','noopener,noreferrer');});
const menu=document.querySelector('.menu-toggle');const nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');}else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
