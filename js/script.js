/* =============================================
   DATA
   ============================================= */
const CATEGORIES = [
  { id: 'all',         label: 'Todos'       },
  { id: 'tecnologia',  label: 'Tecnologia'  },
  { id: 'ia',          label: 'Inteligência Artificial' },
  { id: 'dev',         label: 'Desenvolvimento' },
  { id: 'gadgets',     label: 'Gadgets'     },
  { id: 'games',       label: 'Games'       },
  { id: 'ciencia',     label: 'Ciência'     },
  { id: 'seguranca',   label: 'Segurança'   },
  { id: 'startups',    label: 'Startups'    },
]

const ARTICLES = [
  {
    id: 1, category: 'ia',
    title: 'Como a IA generativa está transformando o mercado de trabalho em 2026',
    excerpt: 'Ferramentas de inteligência artificial já automatizam tarefas antes exclusivamente humanas. Especialistas debatem o impacto real no emprego e quais habilidades serão mais valorizadas.',
    content: `<p>A inteligência artificial generativa deixou de ser curiosidade tecnológica e passou a integrar o cotidiano de empresas de todos os setores. Em 2026, mais de 60% das grandes corporações brasileiras já utilizam alguma ferramenta de IA para automatizar processos internos, segundo levantamento da Fundação Getúlio Vargas.</p><h2>O que está mudando no dia a dia</h2><p>Tarefas como redação de relatórios, análise de dados, atendimento ao cliente e até codificação de software já são realizadas — ao menos parcialmente — por modelos de linguagem. Isso não significa necessariamente a extinção de empregos, mas uma reconfiguração profunda das funções.</p><p>"O profissional do futuro não compete com a IA, mas trabalha ao lado dela", afirma Carla Mendonça, diretora de inovação de uma consultoria paulistana. "Quem souber promover, revisar e dirigir esses sistemas terá enorme vantagem competitiva."</p><h2>Habilidades em alta</h2><p>Pensamento crítico, comunicação clara, criatividade e a capacidade de fazer as perguntas certas para os sistemas de IA são as competências mais valorizadas por recrutadores. Cursos de prompt engineering, análise de dados e ética em IA têm registrado crescimento de matrículas acima de 200% em plataformas como Coursera e Alura.</p><p>A transformação é inevitável. A questão agora é como cada setor e cada profissional vão se adaptar.</p>`,
    author: 'Mariana Costa',
    date: '2026-04-05',
    readTime: '5 min',
    reads: 4820,
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80'
  },
  {
    id: 2, category: 'dev',
    title: 'Next.js 16 traz Turbopack estável e React Compiler por padrão',
    excerpt: 'A Vercel anunciou o lançamento do Next.js 16 com melhorias significativas de performance, incluindo o Turbopack como bundler padrão e suporte nativo ao novo React Compiler.',
    content: `<p>O framework mais popular do ecossistema React ganhou uma nova versão major com mudanças que prometem impactar significativamente o fluxo de desenvolvimento. O Next.js 16, lançado em março de 2026, traz o Turbopack como bundler padrão e o React Compiler como funcionalidade estável.</p><h2>Turbopack: o fim da espera</h2><p>Depois de anos em beta, o Turbopack finalmente substituiu o Webpack como bundler padrão do Next.js. Os ganhos de performance são consideráveis: builds de desenvolvimento até 10x mais rápidos em projetos grandes, e hot module replacement (HMR) quase instantâneo mesmo em codebases com centenas de componentes.</p><h2>React Compiler em produção</h2><p>O React Compiler automatiza a memoização de componentes, eliminando a necessidade de useMemo e useCallback em boa parte dos casos. "A experiência de desenvolvimento melhorou absurdamente", relata Felipe Andrade, desenvolvedor full-stack. "Simplesmente parei de pensar em otimizações manuais."</p><p>A nova versão também introduz mudanças na forma como params e searchParams são tratados: agora são Promises e precisam ser await em Server Components, exigindo atenção ao migrar projetos existentes.</p>`,
    author: 'Rafael Souza',
    date: '2026-04-04',
    readTime: '4 min',
    reads: 3210,
    image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80'
  },
  {
    id: 3, category: 'gadgets',
    title: 'Apple Vision Pro 2 chega ao Brasil com preço mais acessível',
    excerpt: 'A segunda geração do headset de realidade mista da Apple foi anunciada para o mercado brasileiro. Veja o que mudou, o que melhorou e se vale o investimento.',
    content: `<p>A Apple finalmente trouxe oficialmente o Vision Pro 2 para o Brasil, com preço inicial de R$ 18.999 — ainda alto, mas significativamente mais acessível que a primeira geração, que era comercializada apenas nos EUA por cerca de US$ 3.499.</p><h2>O que melhorou</h2><p>A principal mudança é no chip: o M4 Pro substitui o M2, trazendo processamento gráfico 40% mais rápido. O display também foi atualizado, com resolução de 4K por olho e taxa de atualização de 120Hz. O peso caiu 15%, tornando o uso prolongado menos fatigante.</p><h2>Vale comprar?</h2><p>Para uso profissional — especialmente em design 3D, arquitetura e medicina — o Vision Pro 2 entrega uma experiência sem paralelo. Para o consumidor comum, ainda é difícil justificar o investimento dado o catálogo de aplicativos ainda em desenvolvimento no Brasil.</p><p>A Apple prometeu uma atualização do visionOS com novos recursos de colaboração e integração com o Mac ainda para o segundo semestre de 2026.</p>`,
    author: 'Juliana Ferraz',
    date: '2026-04-03',
    readTime: '3 min',
    reads: 5640,
    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&q=80'
  },
  {
    id: 4, category: 'seguranca',
    title: 'Novo malware mira carteiras de criptomoedas no Brasil',
    excerpt: 'Pesquisadores de segurança identificaram uma campanha sofisticada de phishing que rouba credenciais de exchanges e wallets de criptomoedas. Veja como se proteger.',
    content: `<p>Uma campanha de malware altamente sofisticada teve como alvo usuários brasileiros de criptomoedas nos últimos três meses, comprometendo mais de 2.000 carteiras digitais e causando prejuízos estimados em R$ 12 milhões, segundo relatório da empresa de segurança CyberShield Brasil.</p><h2>Como o ataque funciona</h2><p>O malware, batizado de CryptoHarvest.BR, se propaga principalmente por e-mails falsos imitando comunicações de exchanges populares como Mercado Bitcoin, Foxbit e Binance. Ao clicar em um link, a vítima é direcionada para uma página idêntica à legítima, onde insere suas credenciais.</p><h2>Como se proteger</h2><p>Os especialistas recomendam: sempre verificar o endereço da URL antes de inserir qualquer dado; ativar autenticação de dois fatores (2FA) com aplicativo — não por SMS; usar uma carteira fria (hardware wallet) para guardar valores significativos; e nunca clicar em links recebidos por e-mail, preferindo acessar exchanges diretamente pelo navegador.</p>`,
    author: 'Bruno Alves',
    date: '2026-04-02',
    readTime: '4 min',
    reads: 2980,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80'
  },
  {
    id: 5, category: 'startups',
    title: 'Startup brasileira capta R$ 200 milhões para expansão na América Latina',
    excerpt: 'A fintech carioca Pagali, especializada em pagamentos instantâneos para pequenos negócios, anunciou uma rodada Série B liderada por fundo americano de venture capital.',
    content: `<p>A Pagali, fintech carioca fundada em 2022, anunciou uma captação de R$ 200 milhões em rodada Série B liderada pelo fundo americano Sequoia Capital, com participação de investidores nacionais como Iporanga Ventures e Canary. O objetivo é expandir as operações para Colômbia, México e Argentina até o final de 2027.</p><h2>O produto</h2><p>A startup oferece uma solução de pagamentos instantâneos focada em microempreendedores e pequenos negócios, com taxas significativamente abaixo da média do mercado e integração nativa com o Pix. Atualmente, a Pagali processa mais de R$ 1,5 bilhão por mês em transações.</p><h2>Próximos passos</h2><p>"O Brasil foi nosso laboratório. Aprendemos muito com os desafios do mercado nacional, e agora estamos prontos para levar essa solução para outros países da América Latina que têm os mesmos problemas de inclusão financeira", afirma Gustavo Lemos, CEO da Pagali.</p>`,
    author: 'Ana Paula Lima',
    date: '2026-04-01',
    readTime: '3 min',
    reads: 1870,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80'
  },
  {
    id: 6, category: 'ciencia',
    title: 'Pesquisadores brasileiros desenvolvem bateria que carrega em 5 minutos',
    excerpt: 'Cientistas da USP criaram um eletrólito sólido que pode revolucionar o armazenamento de energia em veículos elétricos e dispositivos móveis.',
    content: `<p>Uma equipe de pesquisadores do Instituto de Química da Universidade de São Paulo (USP) desenvolveu um protótipo de bateria de estado sólido capaz de ser carregado completamente em menos de cinco minutos, mantendo 90% da capacidade original após 2.000 ciclos de carga.</p><h2>A tecnologia por trás</h2><p>A inovação está no eletrólito sólido desenvolvido pelo grupo, baseado em um composto de sulfeto de lítio modificado com nanopartículas de óxido de silício. A combinação aumenta drasticamente a condutividade iônica — parâmetro que determina a velocidade de carga — sem comprometer a estabilidade química da bateria.</p><h2>Quando chega ao mercado?</h2><p>Os pesquisadores estimam que a tecnologia pode atingir escala industrial entre 2029 e 2031, a depender de parcerias com fabricantes. Já há interesse formalizado de duas montadoras de veículos elétricos e uma empresa de eletrônicos de consumo, cujos nomes não foram divulgados.</p>`,
    author: 'Thiago Nascimento',
    date: '2026-03-31',
    readTime: '4 min',
    reads: 3450,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80'
  },
  {
    id: 7, category: 'games',
    title: 'GTA VI finalmente tem data de lançamento confirmada para PC',
    excerpt: 'A Rockstar Games anunciou que a versão para PC de Grand Theft Auto VI chegará em outubro de 2026, seis meses após o lançamento nos consoles.',
    content: `<p>A Rockstar Games confirmou que a versão para PC de Grand Theft Auto VI será lançada em 14 de outubro de 2026, encerrando meses de especulações sobre a data. O anúncio foi feito durante a conferência PC Gaming Show e foi recebido com entusiasmo pela comunidade.</p><h2>O que esperar</h2><p>Segundo a Rockstar, a versão para PC aproveitará ao máximo o hardware moderno, com suporte a ray tracing completo, resolução 8K, framerates desbloqueados e texturas de ultra qualidade. A empresa também prometeu suporte nativo para DLSS 4, FSR 4 e XeSS.</p><h2>Requisitos mínimos e recomendados</h2><p>Os requisitos mínimos incluem uma GPU equivalente à RTX 3070 e 16 GB de RAM, o que indica que o jogo será tecnicamente exigente. Os requisitos recomendados para a experiência completa em 4K pedem uma RTX 5080 ou equivalente AMD.</p>`,
    author: 'Lucas Cardoso',
    date: '2026-03-30',
    readTime: '3 min',
    reads: 7120,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80'
  },
  {
    id: 8, category: 'tecnologia',
    title: 'Google lança Gemini Ultra 3 com capacidade de raciocínio avançado',
    excerpt: 'O mais recente modelo de linguagem do Google supera concorrentes em benchmarks de lógica, matemática e programação, segundo a empresa.',
    content: `<p>O Google DeepMind anunciou o Gemini Ultra 3, a mais nova versão do seu principal modelo de inteligência artificial. Segundo a empresa, o modelo supera o GPT-5 da OpenAI e o Claude Opus 4 da Anthropic em benchmarks padronizados de raciocínio lógico, resolução de problemas matemáticos e geração de código.</p><h2>O que há de novo</h2><p>O Gemini Ultra 3 introduz o que o Google chama de "raciocínio em cadeia estendida" — a capacidade de decompor problemas complexos em etapas menores antes de elaborar uma resposta. Isso resulta em respostas mais precisas e com menos alucinações em domínios especializados como direito, medicina e engenharia.</p><h2>Disponibilidade</h2><p>O modelo já está disponível para assinantes do Google One AI Premium e para desenvolvedores via Google AI Studio. Uma versão menor e mais eficiente, chamada Gemini Flash 3, foi lançada simultaneamente com foco em aplicações de baixa latência e custos reduzidos de inferência.</p>`,
    author: 'Fernanda Torres',
    date: '2026-03-29',
    readTime: '5 min',
    reads: 4230,
    image: 'https://images.unsplash.com/photo-1655720828018-edd2daec9349?w=800&q=80'
  },
]

/* =============================================
   STATE
   ============================================= */
let currentUser = null
let currentTheme = localStorage.getItem('ts-theme') || 'light'
let currentCategory = 'all'
let users = JSON.parse(localStorage.getItem('ts-users') || '[]')

/* =============================================
   UTILS
   ============================================= */
function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

function formatReads(n) {
  return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n
}

function showToast(msg, type = 'success') {
  const wrap = document.getElementById('toastWrap')
  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  const icon = type === 'success'
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
  toast.innerHTML = icon + msg
  wrap.appendChild(toast)
  setTimeout(() => toast.remove(), 3800)
}

/* =============================================
   THEME
   ============================================= */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t)
  document.getElementById('iconSun').style.display  = t === 'dark'  ? 'block' : 'none'
  document.getElementById('iconMoon').style.display = t === 'light' ? 'block' : 'none'
  localStorage.setItem('ts-theme', t)
  currentTheme = t
}

function toggleTheme() {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light')
}

/* =============================================
   AUTH UI
   ============================================= */
function updateAuthUI() {
  const authBtns = document.getElementById('authButtons')
  const userMenu  = document.getElementById('userMenu')
  const avatarBtn = document.getElementById('avatarBtn')
  const dropdownName = document.getElementById('dropdownName')

  if (currentUser) {
    authBtns.style.display = 'none'
    userMenu.style.display = 'flex'
    const initials = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    avatarBtn.textContent = initials
    dropdownName.textContent = currentUser.name
  } else {
    authBtns.style.display = 'flex'
    userMenu.style.display = 'none'
  }
}

function toggleUserDropdown() {
  const d = document.getElementById('userDropdown')
  const btn = document.getElementById('avatarBtn')
  const isOpen = d.classList.toggle('open')
  btn.setAttribute('aria-expanded', isOpen)
}

document.addEventListener('click', (e) => {
  const wrap = document.querySelector('.user-menu-wrap')
  if (wrap && !wrap.contains(e.target)) {
    document.getElementById('userDropdown').classList.remove('open')
    document.getElementById('avatarBtn')?.setAttribute('aria-expanded', 'false')
  }
})

function logout() {
  currentUser = null
  localStorage.removeItem('ts-session')
  updateAuthUI()
  document.getElementById('userDropdown').classList.remove('open')
  showToast('Você saiu da conta.')
  navigate('home')
}

/* =============================================
   NAVIGATION / ROUTING
   ============================================= */
function navigate(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
  const target = document.getElementById('page-' + page)
  if (target) target.classList.add('active')
  window.scrollTo({ top: 0, behavior: 'smooth' })

  if (page === 'article' && data) renderArticle(data)
  if (page === 'home') renderHome()
  if (page === 'profile') renderProfile()
}

/* =============================================
   CATEGORY NAV
   ============================================= */
function renderCatNav() {
  const nav = document.getElementById('catNav')
  nav.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${c.id === currentCategory ? 'active' : ''}"
      onclick="filterCategory('${c.id}')"
      aria-pressed="${c.id === currentCategory}">${c.label}</button>
  `).join('')
}

function filterCategory(id) {
  currentCategory = id
  renderCatNav()

  if (id === 'all') {
    navigate('home')
    renderHome()
    return
  }

  const results = ARTICLES.filter(a => a.category === id)
  const cat = CATEGORIES.find(c => c.id === id)

  document.getElementById('searchResultTitle').textContent = cat.label
  document.getElementById('searchResultSub').textContent =
    results.length > 0
      ? `${results.length} artigo${results.length !== 1 ? 's' : ''} encontrado${results.length !== 1 ? 's' : ''}`
      : 'Nenhum artigo nesta categoria ainda.'

  renderArticleList('searchResultList', results)
  navigate('search')
}

/* =============================================
   SEARCH
   ============================================= */
function doSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase()
  if (!q) return

  currentCategory = 'all'
  renderCatNav()

  const results = ARTICLES.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.excerpt.toLowerCase().includes(q) ||
    a.content.toLowerCase().includes(q)
  )

  document.getElementById('searchResultTitle').textContent = `Resultados para "${q}"`
  document.getElementById('searchResultSub').textContent =
    results.length > 0
      ? `${results.length} artigo${results.length !== 1 ? 's' : ''} encontrado${results.length !== 1 ? 's' : ''}`
      : 'Nenhum resultado encontrado. Tente outro termo.'

  renderArticleList('searchResultList', results)
  navigate('search')
}

/* =============================================
   RENDER HELPERS
   ============================================= */
function articleCardHTML(a) {
  const cat = CATEGORIES.find(c => c.id === a.category)
  return `
    <div class="article-item" onclick="openArticle(${a.id})" role="article" tabindex="0"
      onkeydown="if(event.key==='Enter') openArticle(${a.id})">
      <div class="article-thumb">
        <img src="${a.image}" alt="${a.title}" loading="lazy" crossorigin="anonymous" />
      </div>
      <div class="article-body">
        <span class="article-cat-badge">${cat ? cat.label : ''}</span>
        <h3 class="article-title">${a.title}</h3>
        <p class="article-excerpt">${a.excerpt}</p>
        <div class="article-meta">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ${a.readTime} de leitura
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${formatReads(a.reads)}
          </span>
          <span>${formatDate(a.date)}</span>
        </div>
      </div>
    </div>`
}

function renderArticleList(containerId, list) {
  const el = document.getElementById(containerId)
  if (list.length === 0) {
    el.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        <h3>Nenhum artigo encontrado</h3>
      </div>`
    return
  }
  el.innerHTML = list.map(articleCardHTML).join('')
}

function renderMostRead(containerId) {
  const sorted = [...ARTICLES].sort((a, b) => b.reads - a.reads).slice(0, 5)
  const el = document.getElementById(containerId)
  el.innerHTML = sorted.map((a, i) => `
    <div class="most-read-item" onclick="openArticle(${a.id})" role="article" tabindex="0"
      onkeydown="if(event.key==='Enter') openArticle(${a.id})">
      <span class="most-read-num" aria-hidden="true">${i + 1}</span>
      <div>
        <div class="most-read-title">${a.title}</div>
        <div class="most-read-date">${formatDate(a.date)}</div>
      </div>
    </div>`
  ).join('')
}

function renderHome() {
  renderArticleList('articleList', ARTICLES)
  renderMostRead('mostReadList')
}

/* =============================================
   ARTICLE PAGE
   ============================================= */
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id)
  if (!a) return

  const cat = CATEGORIES.find(c => c.id === a.category)
  document.getElementById('articleContent').innerHTML = `
    <button class="article-back" onclick="navigate('home')" aria-label="Voltar para início">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
      Voltar
    </button>
    <div class="article-hero">
      <img src="${a.image}" alt="${a.title}" crossorigin="anonymous" />
    </div>
    <header class="article-header">
      <span class="article-cat-badge">${cat ? cat.label : ''}</span>
      <h1>${a.title}</h1>
      <div class="article-meta">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          ${a.author}
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          ${formatDate(a.date)}
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${a.readTime} de leitura
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          ${formatReads(a.reads)} leituras
        </span>
      </div>
    </header>
    <div class="article-body-text">${a.content}</div>
  `

  renderMostRead('mostReadListArticle')
  navigate('article', id)
}

/* =============================================
   PROFILE PAGE
   ============================================= */
function renderProfile() {
  if (!currentUser) {
    navigate('login')
    return
  }

  const initials = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  const memberSince = new Date(currentUser.id).toLocaleDateString('pt-BR', { 
    month: 'long', 
    year: 'numeric' 
  })

  document.getElementById('profileContent').innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar-wrap">
        <div class="profile-avatar-large">${initials}</div>
        <div class="profile-info">
          <h1>${currentUser.name}</h1>
          <p>Membro desde ${memberSince}</p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="profile-stat">
          <span class="profile-stat-value">${ARTICLES.length}</span>
          <span class="profile-stat-label">Artigos disponíveis</span>
        </div>
        <div class="profile-stat">
          <span class="profile-stat-value">${users.length}</span>
          <span class="profile-stat-label">Usuários cadastrados</span>
        </div>
        <div class="profile-stat">
          <span class="profile-stat-value">${CATEGORIES.length - 1}</span>
          <span class="profile-stat-label">Categorias</span>
        </div>
      </div>
    </div>

    <div class="profile-section">
      <h2>Informações da conta</h2>
      <div class="profile-field">
        <span class="profile-field-label">Nome completo</span>
        <span class="profile-field-value">${currentUser.name}</span>
      </div>
      <div class="profile-field">
        <span class="profile-field-label">E-mail</span>
        <span class="profile-field-value">${currentUser.email}</span>
      </div>
      <div class="profile-field">
        <span class="profile-field-label">Tema preferido</span>
        <span class="profile-field-value">${currentTheme === 'dark' ? 'Escuro' : 'Claro'}</span>
      </div>
    </div>

    <div class="profile-section">
      <h2>Preferências de leitura</h2>
      <div class="profile-field">
        <span class="profile-field-label">Categoria favorita</span>
        <span class="profile-field-value">Inteligência Artificial</span>
      </div>
      <div class="profile-field">
        <span class="profile-field-label">Artigos lidos (estimado)</span>
        <span class="profile-field-value">12 artigos</span>
      </div>
    </div>
  `
}

/* =============================================
   AUTH FORMS
   ============================================= */
function validateField(inputId, errorId, condition) {
  const input = document.getElementById(inputId)
  const err   = document.getElementById(errorId)
  if (condition) {
    input.classList.remove('error')
    err.classList.remove('show')
    return true
  } else {
    input.classList.add('error')
    err.classList.add('show')
    return false
  }
}

function handleLogin(e) {
  e.preventDefault()
  const email    = document.getElementById('loginEmail').value.trim()
  const password = document.getElementById('loginPassword').value

  const v1 = validateField('loginEmail',    'loginEmailErr',    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  const v2 = validateField('loginPassword', 'loginPasswordErr', password.length > 0)
  if (!v1 || !v2) return

  const alert = document.getElementById('loginAlert')

  const user = users.find(u => u.email === email && u.password === password)
  if (!user) {
    alert.textContent = 'E-mail ou senha incorretos. Verifique e tente novamente.'
    alert.className = 'alert alert-error show'
    return
  }

  alert.className = 'alert'
  currentUser = user
  localStorage.setItem('ts-session', JSON.stringify(user))
  updateAuthUI()
  showToast(`Bem-vindo de volta, ${user.name.split(' ')[0]}!`)
  document.getElementById('loginForm').reset()
  navigate('home')
}

function handleRegister(e) {
  e.preventDefault()
  const name     = document.getElementById('regName').value.trim()
  const email    = document.getElementById('regEmail').value.trim()
  const password = document.getElementById('regPassword').value
  const confirm  = document.getElementById('regConfirm').value

  const v1 = validateField('regName',     'regNameErr',     name.length > 1)
  const v2 = validateField('regEmail',    'regEmailErr',    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  const v3 = validateField('regPassword', 'regPasswordErr', password.length >= 6)
  const v4 = validateField('regConfirm',  'regConfirmErr',  password === confirm)
  if (!v1 || !v2 || !v3 || !v4) return

  const alert = document.getElementById('registerAlert')

  if (users.find(u => u.email === email)) {
    alert.textContent = 'Este e-mail já está cadastrado. Tente fazer login.'
    alert.className = 'alert alert-error show'
    return
  }

  const newUser = { id: Date.now(), name, email, password }
  users.push(newUser)
  localStorage.setItem('ts-users', JSON.stringify(users))
  localStorage.setItem('ts-session', JSON.stringify(newUser))
  currentUser = newUser
  updateAuthUI()

  // Mostra tela de sucesso
  document.getElementById('registerFormWrap').style.display = 'none'
  document.getElementById('successMsg').textContent =
    `Bem-vindo(a), ${name.split(' ')[0]}! Sua conta foi criada com sucesso.`
  document.getElementById('registerSuccess').style.display = 'block'
  document.getElementById('registerForm').reset()
  alert.className = 'alert'
}

function toggleMobileMenu() {
  // Mobile: ao clicar no hambúrguer, faz scroll para a cat-nav (comportamento simples)
  document.querySelector('.cat-nav').scrollIntoView({ behavior: 'smooth' })
}

/* =============================================
   INIT
   ============================================= */
function init() {
  // Restore session
  const savedSession = localStorage.getItem('ts-session')
  if (savedSession) {
    try { currentUser = JSON.parse(savedSession) } catch(_) {}
  }

  // Restore register form state
  document.getElementById('registerFormWrap').style.display = 'block'
  document.getElementById('registerSuccess').style.display = 'none'

  applyTheme(currentTheme)
  renderCatNav()
  renderHome()
  updateAuthUI()
}

init()
