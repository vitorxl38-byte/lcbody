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
const whatsappIcon = '<svg class="whatsapp-icon" viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12.04 2a9.83 9.83 0 0 0-8.51 14.75L2 22l5.38-1.41a9.89 9.89 0 0 0 4.65 1.16A9.88 9.88 0 0 0 12.04 2Zm0 18.07a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.19.84.85-3.11-.2-.31a8.2 8.2 0 1 1 7.01 3.9Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.38-.12-.55.13-.16.24-.63.8-.77.97-.14.16-.29.18-.54.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.24.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.43l-.47-.01a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.65 4.2 3.72.59.25 1.05.4 1.4.51.59.19 1.13.17 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z"/></svg>';
const createWhatsApp = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const makeLink = (a, message) => { a.href=createWhatsApp(message); a.target='_blank'; a.rel='noopener noreferrer'; };
document.querySelectorAll('.wa-link').forEach(a=>makeLink(a,a.dataset.message));
const floatingWhatsApp = document.querySelector('.floating-wa');
if (floatingWhatsApp) floatingWhatsApp.innerHTML = `${whatsappIcon}<span>WhatsApp</span>`;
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
    card.innerHTML=`<div class="catalog-image"><img src="${item.image}" alt="${item.alt}" loading="lazy" /><span class="image-label">Imagem ilustrativa</span></div><div class="card-content"><span class="card-tag">${item.label}</span><h3>${item.title}</h3><p>${item.description}</p><a class="catalog-whatsapp" aria-label="Consultar ${item.title} pelo WhatsApp">${whatsappIcon}<span>Consultar no WhatsApp</span><span class="wa-arrow" aria-hidden="true">↗</span></a></div>`;
    makeLink(card.querySelector('a'),item.message);grid.append(card);
  });
}
filters.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderCatalog();}));
search.addEventListener('input',renderCatalog);renderCatalog();
const serviceList=document.getElementById('service-list');
services.forEach(service=>{const a=document.createElement('a');a.className='service-item';a.innerHTML=`<span class="service-info"><h3>${service.title}</h3><p>${service.description}</p></span><span class="service-whatsapp" aria-hidden="true">${whatsappIcon}<span>WhatsApp</span></span>`;a.setAttribute('aria-label',`Consultar ${service.title} pelo WhatsApp`);makeLink(a,service.message);serviceList.append(a);});
const booking = document.getElementById('booking-form');
const serviceSelect=document.getElementById('booking-service');
[...services.map(s=>s.title),'Consulta de joias e piercings','Outro atendimento'].forEach(title=>{const opt=document.createElement('option');opt.value=title;opt.textContent=title;serviceSelect.append(opt);});
booking.addEventListener('submit',event=>{event.preventDefault();if(!booking.reportValidity())return;const name=document.getElementById('customer-name').value.trim();const service=serviceSelect.value;const note=document.getElementById('booking-note').value.trim();if(!name){document.getElementById('customer-name').focus();return;}const message=`Olá, Lourena! Meu nome é ${name}. Vim pelo site da LC e gostaria de solicitar um agendamento.\n\nServiço: ${service}${note?`\nObservação: ${note}`:''}\n\nVocê poderia me informar os horários disponíveis e como confirmar o agendamento?`;window.open(createWhatsApp(message),'_blank','noopener,noreferrer');});
const menu=document.querySelector('.menu-toggle');const nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');}else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
