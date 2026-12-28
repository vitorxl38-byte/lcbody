const WHATSAPP='5531997952610';
const icons={
  whatsapp:'<path fill="currentColor" stroke="none" d="M12.04 2a9.83 9.83 0 0 0-8.51 14.75L2 22l5.38-1.41a9.89 9.89 0 0 0 4.65 1.16A9.88 9.88 0 0 0 12.04 2Zm0 18.07a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.19.84.85-3.11-.2-.31a8.2 8.2 0 1 1 7.01 3.9Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.38-.12-.55.13-.16.24-.63.8-.77.97-.14.16-.29.18-.54.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.24.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.43l-.47-.01a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.65 4.2 3.72.59.25 1.05.4 1.4.51.59.19 1.13.17 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z"/>',
  'arrow-right':'<path d="M5 12h13m-5-5 5 5-5 5"/>', 'arrow-up':'<path d="M12 19V6m-5 5 5-5 5 5"/>',
  menu:'<path d="M4 8h16M4 16h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',search:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.3 4.3"/>',
  gem:'<path d="M3 8 7 3h10l4 5-9 13L3 8Zm0 0h18M7 3l5 5 5-5M8.5 8 12 21 15.5 8"/>',heart:'<path d="M20.7 8.2c0-2.3-1.9-4.2-4.2-4.2-1.8 0-3.2 1-4.5 2.4C10.7 5 9.3 4 7.5 4A4.2 4.2 0 0 0 3.3 8.2c0 4.5 5.2 8.1 8.7 11.1 3.5-3 8.7-6.6 8.7-11.1Z"/>',
  calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M7.5 3.5v4m9-4v4m-13 3h17m-12 4h3m2 0h3m-8 3h3"/>',message:'<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.7-.8L4 20l1-4.1a8.5 8.5 0 1 1 15.5-4.4Z"/><path d="M8 11.5h8"/>',
  check:'<path d="m5 12 4.8 4.8L19 7.5"/>',shield:'<path d="M12 3c2.5 1.6 5.5 2.4 8 2.6v6.1c0 5-3.2 8.1-8 10.3-4.8-2.2-8-5.3-8-10.3V5.6c2.5-.2 5.5-1 8-2.6Z"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/>',
  ear:'<path d="M8 17.5c0-1.7 1.2-2.7 2.6-3.3 2.7-1.1 5.1-3.3 5.1-6.4A5.1 5.1 0 0 0 10.6 2.7C7.7 2.7 5.7 4.5 5.4 7M8 17.5c0 2 1.6 3.8 3.7 3.8 2.4 0 3.8-1.8 4.2-4.2.5-2.7 4-4.5 4-9.2C19.9 3.8 16.7 1 12.6 1"/><path d="M8.8 8.3c.2-1.3 1.2-2.1 2.5-2.1 1.6 0 2.5.9 2.5 2.2 0 1.5-1 2.3-2.9 3.2"/>',
  care:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7v10M7 12h10"/>',tag:'<path d="M3.8 5H12l8.3 8.2-7.1 7.1-8.4-8.2V5Z"/><circle cx="8.6" cy="8.6" r="1.2"/>'
};
const icon=name=>`<svg class="icon ${name==='whatsapp'?'whatsapp':''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]||''}</svg>`;
const insertIcons=()=>document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)});
// Categorias na ordem das referências fotográficas enviadas pela LC.
const categories = [
  {
    "id": "all",
    "label": "Todas"
  },
  {
    "id": "conch",
    "label": "Conch",
    "title": "Piercing Conch",
    "numbers": [
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33,
      34,
      82,
      95,
      96,
      110
    ],
    "reference": {
      "slug": "conch",
      "number": 13
    }
  },
  {
    "id": "labret",
    "label": "Labret decorado",
    "title": "Labret decorado",
    "numbers": [
      81,
      9,
      10,
      11,
      12,
      42,
      44,
      45,
      57,
      58,
      59,
      60,
      61,
      62,
      63,
      64,
      65,
      66,
      67,
      68,
      69,
      70,
      71,
      72,
      73,
      74,
      75,
      76,
      77,
      78,
      79,
      80,
      83,
      84,
      85,
      86,
      87,
      88,
      89,
      90,
      91,
      92,
      93,
      94,
      97,
      98,
      99,
      100,
      101,
      102,
      103,
      104,
      105,
      106,
      107,
      108,
      109,
      111,
      112,
      113,
      114,
      115,
      116,
      117,
      118,
      119,
      120,
      121,
      122,
      123,
      124,
      125,
      126,
      127,
      128,
      129,
      130,
      131,
      132,
      133,
      144,
      147,
      153,
      154,
      155,
      156,
      157,
      158,
      159,
      160,
      161,
      162,
      163,
      164,
      165,
      166,
      167,
      168,
      169,
      170,
      171,
      172,
      173,
      174,
      175,
      176,
      177,
      178,
      179,
      180,
      181,
      182,
      183,
      184,
      185,
      186,
      187,
      188
    ],
    "reference": {
      "slug": "labret",
      "number": 81
    }
  },
  {
    "id": "umbigo",
    "label": "Umbigo",
    "title": "Piercing de umbigo",
    "numbers": [
      148,
      35,
      36,
      37,
      38,
      39,
      40,
      41,
      149,
      150
    ],
    "reference": {
      "slug": "umbigo",
      "number": 148
    }
  },
  {
    "id": "australiano",
    "label": "Australianos",
    "title": "Piercing australiano",
    "numbers": [
      8,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "reference": {
      "slug": "australianos",
      "number": 8
    },
    "application": {
      "slug": "australianos-aplicacao",
      "title": "Australianos na orelha"
    }
  },
  {
    "id": "daith-septo",
    "label": "Daith/Septo",
    "title": "Piercing Daith/Septo",
    "numbers": [
      138,
      134,
      135,
      136,
      137,
      139,
      140,
      141,
      142,
      143,
      145,
      146
    ],
    "reference": {
      "slug": "daith-septo",
      "number": 138
    }
  },
  {
    "id": "rook",
    "label": "Rook",
    "title": "Piercing Rook",
    "numbers": [],
    "reference": {
      "slug": "rook",
      "title": "Piercing Rook"
    }
  },
  {
    "id": "mamilo-intimo",
    "label": "Mamilo / Íntimo",
    "title": "Piercing Mamilo/Íntimo",
    "numbers": [],
    "reference": {
      "slug": "mamilo-intimo",
      "title": "Piercing Mamilo / Íntimo"
    }
  },
  {
    "id": "furo-humanizado-bebe",
    "label": "Furo humanizado Bebê",
    "title": "Furo humanizado em bebê",
    "numbers": [],
    "reference": {
      "slug": "furo-humanizado-bebe",
      "title": "Furo humanizado em bebê",
      "service": true
    }
  },
  {
    "id": "aba-nasal",
    "label": "Aba nasal",
    "title": "Piercing para aba nasal",
    "numbers": [],
    "reference": {
      "slug": "aba-nasal",
      "title": "Piercing de aba nasal"
    }
  },
  {
    "id": "brincos",
    "label": "Brinco",
    "title": "Brinco",
    "numbers": [],
    "reference": {
      "slug": "brinco",
      "title": "Composição de brincos"
    }
  },
  {
    "id": "reconstrucao-lobulo",
    "label": "Reconstrução do lóbulo",
    "title": "Reconstrução do lóbulo",
    "numbers": [],
    "reference": {
      "slug": "reconstrucao-lobulo",
      "title": "Reconstrução do lóbulo",
      "service": true
    }
  },
  {
    "id": "remocao-queloide",
    "label": "Remoção de queloide",
    "title": "Remoção de queloide",
    "numbers": [],
    "reference": {
      "slug": "remocao-queloide",
      "title": "Remoção de queloide",
      "service": true
    }
  }
];
const productNames = {
  1: 'Trio com pedras turquesa', 2: 'Trio com pedras lilás', 3: 'Trio com pedras rosa', 4: 'Trio com brilho claro',
  9: 'Trio com pedras em tons frios', 10: 'Trio multicolorido', 11: 'Seleção com toque violeta',
  20: 'Duo com pedras claras', 21: 'Duo de joias com brilho dourado', 24: 'Duo dourado com frisos',
  35: 'Joia com pingente turquesa', 36: 'Joia com pingente azul', 37: 'Joia com pingente vermelho',
  38: 'Joia com pingente rosa', 40: 'Joia com pingente rosa-claro', 41: 'Joia com pingente azul-claro',
  59: 'Flores com brilho claro', 65: 'Joia em formato de cruz', 84: 'Cruz com pedras claras',
  100: 'Coração de acabamento dourado', 101: 'Borboleta delicada', 103: 'Borboleta com pedras claras',
  106: 'Pontos de luz em tom verde', 107: 'Pontos de luz em tom azul', 108: 'Ponto de luz em tom vermelho',
  109: 'Laço de acabamento dourado', 113: 'Coração de brilho claro', 129: 'Flor com pedras claras',
  134: 'Argola com pedras claras', 135: 'Argola com detalhes dourados', 136: 'Argola com pedras ao redor',
  137: 'Argola com pontos dourados', 140: 'Argola dourada lisa', 146: 'Argola de formato triangular',
  148: 'Piercing com coração pendente', 149: 'Piercing com pedra redonda pendente',
  155: 'Curvado com pontos de luz', 158: 'Curvado com pedras claras', 171: 'Curvado com fileira de brilho',
  172: 'Curvado multicolorido', 173: 'Curvado com pedras douradas e claras', 181: 'Joia oval com pedra azul',
  184: 'Borboleta de brilho claro',
};
const catalogCode = number => `LC-${String(number).padStart(3, '0')}`;
const officialPhoto = number => `assets/oficial/${String(number).padStart(3, '0')}.webp`;
const galleryNumbers = new Set(officialGallery.map(([number]) => number));
const upgradedReferences = new Set(['reconstrucao-lobulo', 'remocao-queloide', 'australianos-aplicacao']);
const referencePhoto = slug => `assets/referencias/${slug}${upgradedReferences.has(slug) ? '-v2' : ''}.webp`;
const categoryCoverPhoto = slug => slug === 'reconstrucao-lobulo' ? 'assets/referencias/reconstrucao-lobulo-capa-v2.webp' : referencePhoto(slug);
// O catálogo mantém todas as peças oficiais; fotos de aplicação aparecem só no filtro pertinente.
const catalog = categories.flatMap(category => {
  const products = (category.numbers || []).filter(number => !galleryNumbers.has(number)).map(number => {
    const code = catalogCode(number);
    const title = category.id === 'umbigo' && number >= 35 && number <= 41
      ? `Piercing de umbigo com pedra ${['turquesa', 'azul', 'vermelha', 'rosa', 'iridescente', 'rosa-clara', 'azul-clara'][number - 35]}`
      : productNames[number] || category.title;
    // Cada código utiliza a fotografia original da peça.
    const image = officialPhoto(number);
    return {
      code, title, category: category.id, label: category.label, image,
      message: `Olá, Lourena! Vim pelo catálogo da LC. Gostaria de consultar a peça ${code} (${title}). Pode me informar o material, as medidas, o valor e a disponibilidade?`,
    };
  });
  const ref = category.application || (!products.length ? category.reference : null);
  if (ref) {
    products.unshift({
      referenceOnly: true, service: Boolean(ref.service), code: '', title: ref.title, category: category.id, label: category.label,
      image: referencePhoto(ref.slug),
      message: ref.service
        ? `Olá, Lourena! Vim pelo site da LC e gostaria de saber mais sobre ${ref.title.toLocaleLowerCase('pt-BR')}. Poderia me orientar sobre a avaliação e os horários disponíveis?`
        : `Olá, Lourena! Vim pelo catálogo da LC e gostaria de conhecer as opções de ${category.label}, conforme a foto de referência. Pode me informar os modelos, valores e disponibilidade?`,
    });
  }
  return products;
});

const services=[
  {title:'Perfurações com técnicas avançadas',icon:'ear',description:'Conheça as opções de perfuração divulgadas pela LC e converse sobre sua preferência, as joias e as orientações do atendimento.',message:'Olá, Lourena! Quero saber mais sobre as perfurações realizadas pela LC e agendar uma avaliação.'},
  {title:'Furo humanizado em bebê',icon:'heart',description:'Converse sobre o atendimento, requisitos, orientações e como funciona o agendamento.',message:'Olá, Lourena! Gostaria de informações sobre o furo humanizado em bebê, orientações e disponibilidade de horário.'},
  {title:'Atendimento para granuloma',icon:'care',description:'Solicite informações sobre a avaliação, esclareça suas dúvidas e conheça as orientações para o atendimento individual.',message:'Olá, Lourena! Gostaria de saber como funciona a avaliação para granuloma e consultar a disponibilidade.'},
  {title:'Reconstrução do lóbulo (lobuloplastia)',icon:'shield',reference:'reconstrucao-lobulo',description:'Entre em contato para esclarecer suas dúvidas, conhecer a forma de atendimento e solicitar uma avaliação individual.',message:'Olá, Lourena! Gostaria de informações sobre reconstrução do lóbulo (lobuloplastia) e como agendar uma avaliação.'},
  {title:'Remoção de queloide',icon:'care',reference:'remocao-queloide',description:'Entre em contato para obter informações sobre a avaliação individual e as orientações de atendimento.',message:'Olá, Lourena! Gostaria de informações sobre a avaliação para remoção de queloide e como agendar.'}
];
const createWhatsApp=message=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
function makeLink(a,message){a.href=createWhatsApp(message);a.target='_blank';a.rel='noopener noreferrer'}
insertIcons();document.querySelectorAll('.wa-link').forEach(a=>makeLink(a,a.dataset.message));document.getElementById('year').textContent=new Date().getFullYear();
const grid = document.getElementById('catalog-grid');
const search = document.getElementById('catalog-search');
const count = document.getElementById('catalog-count');
const reset = document.getElementById('reset-catalog');
const more = document.getElementById('more-products');
const dialog = document.getElementById('photo-dialog');
const photo = document.getElementById('photo-preview');
const photoTitle = document.getElementById('photo-title');
const photoLink = document.getElementById('photo-whatsapp');
const pageSize = 12;
const categoryOrder = ['conch','labret','umbigo','reconstrucao-lobulo','furo-humanizado-bebe','remocao-queloide','australiano','daith-septo','rook','mamilo-intimo','aba-nasal','brincos'];
const featuredCategories = categoryOrder.map(id => categories.find(category => category.id === id)).filter(Boolean);
let filter = 'all';
let visible = 0;
let results = [];

const normalize = text => text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function openPhoto(image, title, message) {
  photo.src = image;
  photo.alt = title;
  photoTitle.textContent = title;
  photoLink.hidden = !message;
  if (message) makeLink(photoLink, message);
  dialog.showModal();
}

dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
const filters = categories.map(category => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter';
  button.dataset.filter = category.id;
  button.textContent = category.label;
  button.addEventListener('click', () => setFilter(category.id));
  return button;
});
document.querySelector('.filters').append(...filters);

function setFilter(next) {
  filter = next;
  filters.forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderCatalog();
}

function clearCatalog() {
  search.value = '';
  setFilter('all');
  document.getElementById('catalog-list').scrollIntoView({behavior: 'smooth', block: 'start'});
}

function selectCategory(id) {
  search.value = '';
  setFilter(id);
  document.getElementById('catalog-list').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  requestAnimationFrame(() => filters.find(button => button.dataset.filter === id)?.focus({preventScroll:true}));
}

function categoryCard(category) {
  const ref = category.application || category.reference;
  const isService = Boolean(ref.service);
  const title = category.title || category.label;
  const card = document.createElement('article');
  card.className = 'catalog-card category-card' + (category.id === 'mamilo-intimo' ? ' category-card--discreet' : '');
  card.dataset.category = category.id;
  card.innerHTML = `
    <button type="button" class="catalog-image product-photo category-open" data-category-open="${category.id}" aria-label="Abrir ${title}">
      ${category.id === 'reconstrucao-lobulo' ? '<span class="case-caption">Antes e depois</span>' : ''}
      <img src="${categoryCoverPhoto(ref.slug)}" alt="${category.id === 'reconstrucao-lobulo' ? 'Fotos originais de antes, durante e depois da reconstrução do lóbulo' : title}" loading="lazy" decoding="async">
      <span class="image-label">${category.id === 'mamilo-intimo' ? 'Abrir categoria para ver a foto' : isService ? 'Ver atendimento' : 'Ver categoria'}</span>
    </button>
    <div class="card-content">
      <div class="product-meta"><span class="card-tag">${isService ? 'Atendimento' : 'Piercings e joias'}</span></div>
      <h3>${title}</h3>
      ${isService
          ? `<a class="catalog-whatsapp" aria-label="Consultar ${title} pelo WhatsApp">${icon('whatsapp')}<span class="cta-label">Consultar atendimento</span></a>`
          : `<button type="button" class="catalog-whatsapp category-open" data-category-open="${category.id}">${icon('arrow-right')}<span class="cta-label">${category.numbers.length ? 'Ver modelos' : 'Ver opções'}</span></button>`}
    </div>`;
  card.querySelectorAll('.category-open').forEach(button => button.addEventListener('click', () => selectCategory(category.id)));
  if (isService) {
    const service = catalog.find(item => item.category === category.id && item.referenceOnly);
    makeLink(card.querySelector('a'), service.message);
  }
  return card;
}

function productCard(item) {
  const card = document.createElement('article');
  card.className = 'catalog-card' + (item.referenceOnly ? ' reference-card' : '');
  const displayCode = item.referenceOnly ? (item.service ? 'Serviço · Avaliação' : 'Foto de referência') : item.code;
  const photoCaption = item.referenceOnly ? item.title : `${item.title} · ${item.code}`;
  card.innerHTML = `
    <button type="button" class="catalog-image product-photo" aria-label="Ampliar foto de ${photoCaption}">
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
      <span class="image-label">Ampliar foto</span>
    </button>
    <div class="card-content">
      <div class="product-meta"><span class="card-tag">${item.label}</span><span class="catalog-code">${displayCode}</span></div>
      <h3>${item.title}</h3>
      <a class="catalog-whatsapp" aria-label="Consultar ${photoCaption} pelo WhatsApp">${icon('whatsapp')}<span class="cta-label">${item.service ? 'Consultar atendimento' : 'Consultar no WhatsApp'}</span></a>
    </div>`;
  card.querySelector('button').addEventListener('click', () => openPhoto(item.image, photoCaption, item.message));
  makeLink(card.querySelector('a'), item.message);
  return card;
}

function showNextProducts() {
  const cards = results.slice(visible, visible + pageSize).map(productCard);
  grid.append(...cards);
  visible += cards.length;
  more.hidden = visible >= results.length;
  const pieces = results.filter(item => !item.referenceOnly).length;
  const shownPieces = results.slice(0, visible).filter(item => !item.referenceOnly).length;
  const refs = results.filter(item => item.referenceOnly).length;
  count.textContent = !pieces && refs
    ? (results.every(item => item.service) ? 'Serviço · Avaliação sob consulta' : '1 foto de referência · Sob consulta')
    : (shownPieces < pieces
        ? `${shownPieces} de ${pieces} peças`
        : `${pieces} ${pieces === 1 ? 'peça encontrada' : 'peças encontradas'}`) + (refs ? ' · Foto de referência' : '');
  return cards[0];
}

function renderCatalog() {
  const query = normalize(search.value.trim()).replace(/\s*-\s*/g, '');
  const terms = query ? query.split(/\s+/) : [];
  const overview = filter === 'all' && !query;
  document.querySelector('.filters').hidden = overview;
  grid.classList.toggle('category-overview', overview);
  if (overview) {
    grid.replaceChildren(...featuredCategories.map(categoryCard));
    count.textContent = `${featuredCategories.length} categorias e atendimentos`;
    reset.hidden = true;
    more.hidden = true;
    return;
  }
  results = catalog.filter(item => {
    const keywords = normalize(`${item.title} ${item.label.replace('/', ' ')} ${item.code.replace('-', '')} ${item.label}`);
    const matchesCurrentFilter = filter === 'all'
      ? (!item.referenceOnly || normalize(item.label) === query || normalize(item.title) === query)
      : item.category === filter;
    return matchesCurrentFilter && terms.every(term => keywords.includes(term));
  });
  visible = 0;
  grid.replaceChildren();
  reset.hidden = false;
  reset.textContent = 'Voltar às categorias';
  if (!results.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const selected = categories.find(category => category.id === filter);
    const hasCategoryPhotos = catalog.some(item => item.category === filter);
    if (filter !== 'all' && !query && !hasCategoryPhotos) {
      const heading = document.createElement('h3');
      heading.textContent = selected.label;
      const description = document.createElement('p');
      description.textContent = 'Consulte os modelos e a disponibilidade diretamente com a Lourena.';
      const contact = document.createElement('a');
      contact.className = 'button wa-button category-consult';
      contact.innerHTML = icon('whatsapp') + ' Consultar no WhatsApp';
      makeLink(contact, `Olá, Lourena! Vim pelo catálogo da LC e gostaria de conhecer as opções da categoria ${selected.label}. Pode me informar os modelos disponíveis e os valores?`);
      empty.append(heading, description, contact);
      grid.append(empty);
      more.hidden = true;
      count.textContent = 'Disponibilidade sob consulta';
      return;
    }
    empty.innerHTML = '<p>Nenhuma peça encontrada. Tente outro termo ou limpe os filtros.</p>';
    grid.append(empty);
  }
  showNextProducts();
}

search.addEventListener('input', renderCatalog);
reset.addEventListener('click', clearCatalog);
more.addEventListener('click', () => showNextProducts()?.querySelector('button').focus());
document.querySelectorAll('[data-quick-filter]').forEach(button => button.addEventListener('click', () => {
  search.value = '';
  setFilter(button.dataset.quickFilter);
  filters.find(filterButton => filterButton.dataset.filter === filter)?.focus({ preventScroll: true });
  document.getElementById('catalog-list').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
setFilter('all');

const gallery = document.getElementById('galeria');
gallery.addEventListener('toggle', () => {
  if (!gallery.open || gallery.dataset.loaded) return;
  const galleryGrid = document.getElementById('gallery-grid');
  for (const [number, title] of officialGallery) {
    const image = officialPhoto(number);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-photo';
    button.setAttribute('aria-label', `Ampliar foto: ${title}`);
    const img = document.createElement('img');
    img.src = image;
    img.alt = title;
    img.loading = 'lazy';
    img.decoding = 'async';
    button.append(img);
    button.addEventListener('click', () => openPhoto(image, title));
    galleryGrid.append(button);
  }
  gallery.dataset.loaded = 'true';
});

const serviceList=document.getElementById('service-list');services.forEach(service=>{
  const card=document.createElement('article');
  card.className='service-card';
  card.innerHTML=`<div class="service-card-top"><span class="service-icon">${icon(service.icon)}</span><div><h3>${service.title}</h3><p>${service.description}</p></div></div><div class="service-footer">${service.reference ? '<button type="button" class="service-reference-button">Ver foto de referência</button>' : ''}<a aria-label="Consultar ${service.title} pelo WhatsApp">${icon('whatsapp')} Consultar no WhatsApp</a></div>`;
  makeLink(card.querySelector('a'),service.message);
  if(service.reference) card.querySelector('.service-reference-button').addEventListener('click',()=>openPhoto(referencePhoto(service.reference),service.title,service.message));
  serviceList.append(card);
});
const booking=document.getElementById('booking-form');const serviceSelect=document.getElementById('booking-service');const dateInput=document.getElementById('booking-date');const now=new Date();const localDate=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;dateInput.min=localDate;
[...services.map(s=>s.title),'Consulta de joias e piercings','Outro atendimento'].forEach(title=>{const option=document.createElement('option');option.value=title;option.textContent=title;serviceSelect.append(option)});
booking.addEventListener('submit',event=>{event.preventDefault();if(!booking.reportValidity())return;const name=document.getElementById('customer-name').value.trim();const service=serviceSelect.value;const note=document.getElementById('booking-note').value.trim();if(!name){document.getElementById('customer-name').focus();return}const preferred=dateInput.value?dateInput.value.split('-').reverse().join('/'):'';const message=`Olá, Lourena! Meu nome é ${name}. Vim pelo site da LC e gostaria de solicitar um agendamento.\n\nServiço: ${service}${preferred?`\nData de preferência: ${preferred}`:''}${note?`\nObservações: ${note}`:''}\n\nVocê poderia me informar a disponibilidade e como confirmar o horário?`;window.open(createWhatsApp(message),'_blank','noopener,noreferrer')});
const menu=document.querySelector('.menu-toggle');const nav=document.getElementById('nav');const menuIcon=menu.querySelector('[data-icon]');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');menuIcon.innerHTML=icon('menu')}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');menuIcon.innerHTML=icon('close')}else closeMenu()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

