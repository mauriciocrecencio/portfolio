export type ProjectMotif = 'molecule' | 'waves' | 'brackets'

type Localized = { pt: string; en: string }

export interface ProjectShot {
  /** path under /public */
  src: string
  /** desktop shots fill the stage; mobile shots get a phone-sized frame;
   *  device shots already include their own frame (transparent mockup) */
  kind: 'desktop' | 'mobile' | 'device'
  alt: Localized
  caption: Localized
}

export interface Project {
  slug: string
  index: string
  title: string
  role: string
  /** hue used by the generated cover (oklch hue angle) */
  hue: number
  motif: ProjectMotif
  summary: { pt: string; en: string }
  description: { pt: string; en: string }
  tags: string[]
  featured: boolean
  /** year the project was built, e.g. '2024' or '2023–2024' */
  year?: string
  /** live site, when public */
  url?: string
  /** screenshots, first one doubles as the cover; empty → generated cover */
  gallery?: ProjectShot[]
  /** stage proportion for the gallery, e.g. '2 / 1' (default 16 / 10) */
  galleryAspect?: string
  highlights?: { pt: string[]; en: string[] }
  /** technical decisions, shown apart from the product highlights */
  engineering?: { pt: string[]; en: string[] }
}

export const projects: Project[] = [
  {
    slug: 'halogenn',
    index: '01',
    title: 'Halogenn',
    role: 'Full-Stack Developer',
    hue: 158,
    motif: 'molecule',
    summary: {
      pt: 'Catálogo B2B de produtos químicos com carrinho de orçamento em três etapas.',
      en: 'B2B chemical products catalogue with a three-step quote cart.',
    },
    description: {
      pt: 'Site e catálogo da Halogenn, fornecedora de reagentes, soluções e meios de cultura para universidades, indústrias e laboratórios. Em vez de um checkout, a compra começa por um orçamento: o cliente filtra o catálogo por família, confere o CAS e o NCM de cada item e monta um carrinho que segue em três etapas — produtos, identificação da empresa e envio — direto para o time comercial. Laudos, FDS e fichas técnicas ficam a uma busca pelo código do lote.',
      en: 'Website and catalogue for Halogenn, a supplier of reagents, solutions and culture media for universities, industry and labs. Instead of a checkout, buying starts with a quote: customers filter the catalogue by family, check each item\'s CAS and NCM codes and build a cart that moves through three steps — products, company details and submission — straight to the sales team. Certificates of analysis, SDS and technical sheets are one lot-number search away.',
    },
    year: '2024',
    url: 'https://www.halogenn.com.br/',
    highlights: {
      pt: [
        'Catálogo filtrável por família — reagentes, soluções e meios de cultura — com CAS e NCM em cada item',
        'Carrinho de orçamento em três etapas, num painel lateral, sem tirar o cliente da página',
        'Consulta de laudos, FDS e fichas técnicas pelo código do lote',
        'Responsivo, com mensagem e orçamento sempre a um toque no celular',
      ],
      en: [
        'Catalogue filterable by family — reagents, solutions and culture media — with CAS and NCM on every item',
        'Three-step quote cart in a side panel, without taking the customer off the page',
        'Certificate, SDS and technical sheet lookup by lot number',
        'Responsive, with message and quote always one tap away on mobile',
      ],
    },
    engineering: {
      pt: [
        'Autenticação com JWT',
        'Modelagem dos dados em MongoDB, com produtos e suas variações',
        'Busca fuzzy por nome e por código do produto',
        'Cadastro de produtos com variações e gerenciamento de imagens',
        'React Query com cache por página: voltar a uma página já vista não refaz a busca',
        'Base pensada para clean code, manutenção e escalabilidade',
      ],
      en: [
        'JWT authentication',
        'MongoDB data modelling, with products and their variants',
        'Fuzzy search by product name and code',
        'Product management with variants and image handling',
        'React Query with per-page caching: going back to a page you have seen does not refetch it',
        'A codebase built around clean code, maintainability and scale',
      ],
    },
    gallery: [
      {
        src: '/projects/halogenn/01-home.webp',
        kind: 'desktop',
        alt: { pt: 'Página inicial da Halogenn', en: 'Halogenn home page' },
        caption: { pt: 'Início — atalhos por público: universidades, indústrias e laboratórios', en: 'Home — entry points by audience: universities, industry and labs' },
      },
      {
        src: '/projects/halogenn/02-catalogo.webp',
        kind: 'desktop',
        alt: { pt: 'Catálogo de produtos com filtros', en: 'Product catalogue with filters' },
        caption: { pt: 'Catálogo — filtros por família e CAS/NCM em cada item', en: 'Catalogue — family filters and CAS/NCM on every item' },
      },
      {
        src: '/projects/halogenn/03-orcamento.webp',
        kind: 'desktop',
        alt: { pt: 'Painel de orçamento com produtos', en: 'Quote panel with products' },
        caption: { pt: 'Orçamento, etapa 1 — revisar produtos e quantidades', en: 'Quote, step 1 — review products and quantities' },
      },
      {
        src: '/projects/halogenn/04-orcamento-dados.webp',
        kind: 'desktop',
        alt: { pt: 'Formulário de identificação do orçamento', en: 'Quote identification form' },
        caption: { pt: 'Orçamento, etapa 2 — identificação da empresa', en: 'Quote, step 2 — company details' },
      },
      {
        src: '/projects/halogenn/05-mobile.webp',
        kind: 'mobile',
        alt: { pt: 'Página inicial no celular', en: 'Home page on mobile' },
        caption: { pt: 'Celular — mensagem e orçamento fixos no topo', en: 'Mobile — message and quote pinned to the top' },
      },
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'React Query', 'JWT', 'Tailwind'],
    featured: true,
  },
  {
    slug: 'aquatechy',
    index: '02',
    title: 'Aquatechy',
    role: 'Full-Stack Developer',
    hue: 225,
    motif: 'waves',
    summary: {
      pt: 'SaaS de gestão para empresas de limpeza de piscinas nos EUA: painel web para o escritório e app para os técnicos.',
      en: 'Management SaaS for US pool service companies: a web dashboard for the office and an app for technicians.',
    },
    description: {
      pt: 'Software de gestão para empresas de manutenção de piscinas nos Estados Unidos. O escritório monta as rotas da semana no painel web, com mapa e otimização de trajeto; o técnico abre o app, segue a rota do dia e registra cada visita — leituras da água, consumíveis, checklist e fotos de antes e depois. Ao concluir, o cliente recebe um relatório do serviço e pode responder por SMS, direto do número da própria empresa.',
      en: 'Management software for pool maintenance companies in the United States. The office builds the week’s routes in the web dashboard, with a map and route optimisation; the technician opens the app, follows the day’s route and logs every visit — water readings, consumables, checklist and before/after photos. When the visit is done, the client gets a service report and can reply by text, straight to the company’s own number.',
    },
    url: 'https://www.aquatechyapp.com/',
    highlights: {
      pt: [
        'Rotas por técnico e por dia da semana, com mapa, distância e tempo estimado',
        'Otimização de rota com a API do Google Maps, escolhendo ponto de partida e de chegada',
        'Visita registrada no app: leituras, consumíveis, checklist e fotos de antes e depois',
        'Relatório de serviço enviado ao cliente, com resposta por SMS pelo número da empresa (Twilio ou Quo)',
      ],
      en: [
        'Routes per technician and weekday, with map, distance and estimated time',
        'Route optimisation on the Google Maps API, with chosen start and end points',
        'Visits logged in the app: readings, consumables, checklist and before/after photos',
        'Service report sent to the client, who can reply by text to the company\'s own number (Twilio or Quo)',
      ],
    },
    engineering: {
      pt: [
        'Rotas com ordenação e reordenação de paradas refletidas em tempo real no mapa',
        'Otimização de trajeto via API do Google',
        'Formulários tipados com React Hook Form e Zod',
        'React Query nos dados do servidor: cache por consulta, invalidação após cada alteração e atualização em segundo plano, sem requisições repetidas',
        'Contribuições no back-end e importação de dados via CSV',
      ],
      en: [
        'Route stops ordered and reordered, reflected on the map in real time',
        'Route optimisation through the Google API',
        'Typed forms with React Hook Form and Zod',
        'React Query for server data: per-query cache, invalidation after every change and background refetching, with no duplicate requests',
        'Back-end contributions and CSV data import',
      ],
    },
    year: '2023',
    galleryAspect: '2 / 1',
    gallery: [
      {
        src: '/projects/aquatechy/01-web-rotas.webp',
        kind: 'desktop',
        alt: { pt: 'Painel web com rotas e mapa', en: 'Web dashboard with routes and map' },
        caption: { pt: 'Web — rotas da semana, reordenáveis, com o trajeto no mapa', en: 'Web — weekly routes, reorderable, with the path on the map' },
      },
      {
        src: '/projects/aquatechy/02-web-dashboard.webp',
        kind: 'desktop',
        alt: { pt: 'Dashboard com fotos de serviço, progresso da rota e pendências', en: 'Dashboard with service photos, route progress and pending issues' },
        caption: { pt: 'Web — dashboard: fotos recentes, progresso da rota do dia e pendências', en: 'Web — dashboard: recent photos, today\'s route progress and pending issues' },
      },
      {
        src: '/projects/aquatechy/04-app-inicio.webp',
        kind: 'device',
        alt: { pt: 'Tela inicial do app', en: 'App home screen' },
        caption: { pt: 'App — a rota do dia e o status de cada visita', en: 'App — the day\'s route and the status of every visit' },
      },
      {
        src: '/projects/aquatechy/05-app-otimizar-rota.webp',
        kind: 'device',
        alt: { pt: 'Otimização de rota no app', en: 'Route optimisation in the app' },
        caption: { pt: 'App — otimizar a rota a partir de um ponto de partida', en: 'App — optimise the route from a chosen start point' },
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'shadcn/ui', 'React Hook Form', 'Zod', 'React Query', 'Google Maps API'],
    featured: true,
  },
  {
    slug: 'rodagem',
    index: '03',
    title: 'Rodagem',
    role: 'Mobile Developer',
    hue: 140,
    motif: 'waves',
    summary: {
      pt: 'App Android e iOS que calcula quanto o carro custa por km, por viagem e por mês, com o consumo real dele.',
      en: 'Android and iOS app that works out what a car really costs per km, per trip and per month, from its real fuel economy.',
    },
    description: {
      pt: 'App para saber quanto o carro custa de verdade. A pessoa registra os abastecimentos e o app calcula o consumo real de cada tanque, o custo por quilômetro e o gasto do mês e do ano. Com esse consumo, ele responde se compensa álcool ou gasolina hoje, quanto custa uma viagem e quanto dá para rodar com um valor. Tudo fica no celular: sem cadastro, sem login e sem servidor.',
      en: 'An app that tells you what your car really costs. You log each fill-up and it works out the real fuel economy of every tank, the cost per kilometre and what you spend per month and per year. From that economy it answers whether ethanol or petrol pays off today, what a trip will cost and how far a given amount will take you. Everything stays on the phone: no sign-up, no login, no server.',
    },
    year: '2026',
    highlights: {
      pt: [
        'Consumo médio e do último tanque, com o histórico em gráfico',
        'Custo por km e gasto do mês, do ano e mês a mês, incluindo IPVA, seguro e manutenção',
        'Álcool ou gasolina com o consumo do próprio carro, e o preço do etanol a partir do qual a gasolina compensa',
        'Calculadoras de viagem, com pedágios e divisão entre as pessoas, e de custo por quilômetro',
        'Vários veículos — flex, diesel, GNV e elétrico — com tema claro e escuro',
      ],
      en: [
        'Average and last-tank fuel economy, with the history on a chart',
        'Cost per km and spending per month, per year and month by month, including tax, insurance and maintenance',
        'Ethanol or petrol using the car\'s own economy, plus the ethanol price above which petrol wins',
        'Trip calculator with tolls and cost splitting, and a cost-per-kilometre calculator',
        'Multiple vehicles — flex, diesel, CNG and electric — with light and dark themes',
      ],
    },
    engineering: {
      pt: [
        'Consumo medido de tanque cheio a tanque cheio: abastecimentos parciais entram na conta e trechos inválidos são descartados',
        'Toda a matemática em funções puras, fora do React, com cerca de 96% de cobertura de testes',
        'Nenhum cálculo devolve NaN ou Infinity: a tela mostra "—" e o motivo, e isso é um invariante testado',
        'SQLite no aparelho com migrations versionadas e soft delete, pronto para uma sincronização futura',
        'Cores com fonte única e teste que reprova contraste ruim; ícone e splash gerados por script',
        'AdMob isolado atrás de uma camada de serviço e analytics com PostHog',
      ],
      en: [
        'Fuel economy measured full tank to full tank: partial fill-ups count and invalid stretches are discarded',
        'All the maths lives in pure functions outside React, with about 96% test coverage',
        'No calculation returns NaN or Infinity: the screen shows "—" and the reason, and that is a tested invariant',
        'On-device SQLite with versioned migrations and soft deletes, ready for future sync',
        'A single source of colour with a test that fails on poor contrast; icon and splash generated by a script',
        'AdMob isolated behind a service layer, and analytics with PostHog',
      ],
    },
    gallery: [
      {
        src: '/projects/rodagem/01-inicio.webp',
        kind: 'mobile',
        alt: { pt: 'Tela inicial com consumo médio e custo por km', en: 'Home screen with average economy and cost per km' },
        caption: { pt: 'Início — consumo médio, custo por km e o gasto do mês', en: 'Home — average economy, cost per km and this month\'s spending' },
      },
      {
        src: '/projects/rodagem/02-abastecimentos.webp',
        kind: 'mobile',
        alt: { pt: 'Lista de abastecimentos', en: 'Fill-up list' },
        caption: { pt: 'Abastecimentos agrupados por mês, com o consumo de cada tanque', en: 'Fill-ups grouped by month, with each tank\'s economy' },
      },
      {
        src: '/projects/rodagem/03-estatisticas.webp',
        kind: 'mobile',
        alt: { pt: 'Estatísticas de gasto e eficiência', en: 'Spending and efficiency statistics' },
        caption: { pt: 'Estatísticas — gasto do ano, eficiência e gasto por mês', en: 'Statistics — yearly spend, efficiency and monthly spend' },
      },
      {
        src: '/projects/rodagem/04-calculadoras.webp',
        kind: 'mobile',
        alt: { pt: 'Lista de calculadoras', en: 'Calculator list' },
        caption: { pt: 'Calculadoras feitas com o consumo real do carro', en: 'Calculators built on the car\'s real economy' },
      },
      {
        src: '/projects/rodagem/05-alcool-gasolina.webp',
        kind: 'mobile',
        alt: { pt: 'Veredito de álcool ou gasolina', en: 'Ethanol or petrol verdict' },
        caption: { pt: 'Álcool ou gasolina — o veredito e o preço de equilíbrio', en: 'Ethanol or petrol — the verdict and the break-even price' },
      },
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Zustand', 'Jest', 'AdMob', 'PostHog'],
    featured: true,
  },
  {
    slug: 'limpa-pdf',
    index: '04',
    title: 'Limpa PDF',
    role: 'Front-end Developer',
    hue: 250,
    motif: 'brackets',
    summary: {
      pt: 'Remove dados pessoais de PDFs direto no navegador: o arquivo nunca sai do computador.',
      en: 'Strips personal data out of PDFs right in the browser: the file never leaves the computer.',
    },
    description: {
      pt: 'Ferramenta para tirar CPF, CNPJ, RG, nomes, telefones, e-mails, endereços e dados bancários de um PDF antes de enviá-lo. O arquivo é processado inteiro no navegador — sem servidor, sem cadastro e sem IA. O que a detecção tem certeza já vem marcado; o que é dúvida espera a decisão da pessoa. No fim, ela baixa um PDF em que os dados foram removidos de verdade, não só cobertos, ou o texto com marcadores como [CPF_1].',
      en: 'A tool that takes CPF and CNPJ numbers, IDs, names, phone numbers, emails, addresses and bank details out of a PDF before it is sent. The whole file is processed in the browser — no server, no sign-up and no AI. What detection is sure of comes already marked; anything uncertain waits for the person to decide. At the end they download a PDF where the data was truly removed, not just covered, or the text with placeholders such as [CPF_1].',
    },
    year: '2026',
    highlights: {
      pt: [
        'Detecta CPF, CNPJ, RG, CNH, PIS, título de eleitor, telefones, e-mails, cartões, datas, IPs e nomes',
        'Revisão lado a lado: o que é certo já vem marcado e o que é dúvida bloqueia o download até a pessoa decidir',
        'Redação real: o texto sai do arquivo, junto com metadados, anexos, comentários e formulários',
        'Verificação no fim confirma que nenhum dado marcado sobrou no PDF',
        'Também exporta o texto limpo, com marcadores como [CPF_1] e [NOME_2]',
      ],
      en: [
        'Detects CPF, CNPJ, ID and driving licence numbers, voter IDs, phones, emails, cards, dates, IPs and names',
        'Side-by-side review: certain findings come marked, and uncertain ones block the download until the person decides',
        'Real redaction: the text leaves the file, along with metadata, attachments, comments and forms',
        'A final check confirms no marked data is left in the PDF',
        'Also exports clean text with placeholders such as [CPF_1] and [NOME_2]',
      ],
    },
    engineering: {
      pt: [
        'MuPDF compilado para WebAssembly, rodando num Web Worker para não travar a interface',
        'Detecção por formato, dígito verificador e dicionário de nomes do IBGE — sem IA e sem rede',
        'Teste no navegador que garante zero requisições de rede durante o uso',
        '159 testes unitários com Vitest e fluxos de ponta a ponta com Playwright',
      ],
      en: [
        'MuPDF compiled to WebAssembly, running in a Web Worker so the interface never freezes',
        'Detection by format, check digits and an IBGE name dictionary — no AI and no network',
        'A browser test guarantees zero network requests while the tool is in use',
        '159 unit tests with Vitest and end-to-end flows with Playwright',
      ],
    },
    gallery: [
      {
        src: '/projects/limpa-pdf/01-inicio.webp',
        kind: 'desktop',
        alt: { pt: 'Página inicial do Limpa PDF', en: 'Limpa PDF home page' },
        caption: { pt: 'Início — escolher o PDF; nada é enviado', en: 'Home — pick a PDF; nothing is uploaded' },
      },
      {
        src: '/projects/limpa-pdf/02-revisao.webp',
        kind: 'desktop',
        alt: { pt: 'Revisão com tarjas e itens pendentes', en: 'Review with redactions and pending items' },
        caption: { pt: 'Revisão — os dados certos já tarjados, a dúvida espera a decisão', en: 'Review — certain data already redacted, the doubtful item waits for a decision' },
      },
      {
        src: '/projects/limpa-pdf/03-verificado.webp',
        kind: 'desktop',
        alt: { pt: 'PDF verificado após a redação', en: 'PDF verified after redaction' },
        caption: { pt: 'Resultado — PDF limpo e verificado: nenhum dado marcado sobrou', en: 'Result — clean, verified PDF: no marked data left' },
      },
    ],
    tags: ['Svelte', 'TypeScript', 'WebAssembly', 'MuPDF', 'Web Workers', 'Vite', 'Vitest', 'Playwright'],
    featured: true,
  },
  {
    slug: 'copa-troca',
    index: '05',
    title: 'Copa Troca',
    role: 'Full-Stack Developer',
    hue: 95,
    motif: 'molecule',
    summary: {
      pt: 'Álbum digital da Copa 2026 com mapa de colecionadores por perto para trocar as figurinhas repetidas.',
      en: 'Digital 2026 World Cup sticker album with a map of nearby collectors for swapping duplicates.',
    },
    description: {
      pt: 'Web app para quem coleciona o álbum da Copa do Mundo 2026. A pessoa marca o que já colou e o que tem repetido, e acompanha o progresso por seleção. O mapa mostra colecionadores do bairro que têm as figurinhas que faltam. A troca começa com uma oferta — o que dá, o que pede e, se quiser, um valor em dinheiro — e segue num chat em tempo real até o encontro presencial. Sem taxa e sem intermediário.',
      en: 'A web app for people collecting the 2026 World Cup sticker album. They mark what is already stuck in and what is duplicated, and follow their progress team by team. The map shows collectors in the neighbourhood who have the stickers they are missing. A swap starts with an offer — what they give, what they ask for and, optionally, some cash — and continues in a real-time chat until they meet in person. No fees, no middleman.',
    },
    year: '2026',
    url: 'https://copatroca.com.br/',
    highlights: {
      pt: [
        'Álbum com as 980 figurinhas, organizado por grupo e seleção, com filtros de faltam e repetidas',
        'Mapa de colecionadores por raio de distância, com localização aproximada por privacidade',
        'Ofertas de troca com figurinhas oferecidas, pedidas e valor em dinheiro',
        'Chat em tempo real em cada oferta para combinar o encontro',
        'Bloqueio e denúncia de usuários, e e-mails nas etapas da troca',
      ],
      en: [
        'All 980 stickers, organised by group and team, with missing and duplicate filters',
        'Collector map by distance radius, with approximate location for privacy',
        'Swap offers listing stickers offered, stickers asked for and an optional cash amount',
        'Real-time chat on every offer to arrange the meet-up',
        'Blocking and reporting users, plus emails at each step of a swap',
      ],
    },
    engineering: {
      pt: [
        'Next.js com App Router e Server Actions validadas com Zod',
        'Supabase com Row Level Security em todas as tabelas e triggers que criam o perfil no cadastro e o chat junto com a oferta',
        'Busca geográfica com PostGIS: uma função filtra por raio (ST_DWithin) e só devolve quem tem repetidas',
        'Chat com Supabase Realtime',
        'React Query para os dados do servidor, Zustand para o estado local e mapa com Leaflet',
        'Sentry para erros, Resend para e-mails e SEO com sitemap, manifest e imagem Open Graph gerada',
      ],
      en: [
        'Next.js App Router with Server Actions validated by Zod',
        'Supabase with Row Level Security on every table, and triggers that create the profile on sign-up and the chat along with the offer',
        'Geo search with PostGIS: a function filters by radius (ST_DWithin) and only returns people with duplicates',
        'Chat on Supabase Realtime',
        'React Query for server data, Zustand for local state and a Leaflet map',
        'Sentry for errors, Resend for email, and SEO with a sitemap, manifest and generated Open Graph image',
      ],
    },
    gallery: [
      {
        src: '/projects/copa-troca/01-landing.webp',
        kind: 'desktop',
        alt: { pt: 'Página inicial do Copa Troca', en: 'Copa Troca landing page' },
        caption: { pt: 'Landing — álbum, repetidas e troca na rua', en: 'Landing — album, duplicates and swapping on the street' },
      },
      {
        src: '/projects/copa-troca/02-album.webp',
        kind: 'desktop',
        alt: { pt: 'Álbum digital por seleção', en: 'Digital album by team' },
        caption: { pt: 'Álbum — 980 figurinhas por grupo e seleção, com contador de repetidas', en: 'Album — 980 stickers by group and team, with a duplicate counter' },
      },
      {
        src: '/projects/copa-troca/03-tempo-real.webp',
        kind: 'desktop',
        alt: { pt: 'Seção do álbum em tempo real', en: 'Real-time album section' },
        caption: { pt: 'Progresso do álbum por seleção, atualizado a cada toque', en: 'Album progress by team, updated with every tap' },
      },
      {
        src: '/projects/copa-troca/04-mapa.webp',
        kind: 'desktop',
        alt: { pt: 'Seção do mapa de colecionadores', en: 'Collector map section' },
        caption: { pt: 'Mapa — quem tem repetidas por perto, com chat e troca presencial', en: 'Map — who has duplicates nearby, with chat and in-person swaps' },
      },
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'PostGIS', 'React Query', 'Zustand', 'Leaflet', 'Tailwind', 'shadcn/ui'],
    featured: true,
  },
  {
    slug: 'jsg3nius',
    index: '06',
    title: 'JSG3nius',
    role: 'Front-end Developer',
    hue: 45,
    motif: 'brackets',
    summary: {
      pt: 'Meu primeiro projeto: um jogo de memória no estilo Genius, com números, sons e ranking.',
      en: 'My first project: a Simon-style memory game with numbers, sounds and a leaderboard.',
    },
    description: {
      pt: 'O projeto onde tudo começou. O JSG3nius é um jogo de memória inspirado no Genius: a cada rodada o jogo mostra uma sequência de números de 1 a 9, cada um com sua nota musical, e o jogador repete tudo no teclado numérico. Acertou, a sequência ganha mais um número; errou, o jogo acaba e a pontuação pode ir para o ranking. Pequeno, mas foi nele que aprendi React, TypeScript, rotas, estado global e testes de ponta a ponta.',
      en: 'Where it all started. JSG3nius is a memory game inspired by Simon: each round the game flashes a sequence of numbers from 1 to 9, each with its own musical note, and the player repeats it on a number pad. Get it right and the sequence grows by one; miss and the game ends, with the score ready to go on the leaderboard. Small, but it is where I learned React, TypeScript, routing, global state and end-to-end testing.',
    },
    year: '2021',
    url: 'https://jsgenius-git-master-mauriciocre.vercel.app/',
    highlights: {
      pt: [
        'Sequência que cresce um número a cada acerto, exibida no ritmo de uma nota por número',
        'Uma nota musical tocada a cada número, gerada no navegador',
        'Teclado travado enquanto a sequência é exibida, para ninguém jogar antes da hora',
        'Tela de fim de jogo com a pontuação e o nome para salvar no ranking',
        'Pensado para o celular, com teclado numérico grande para o toque',
      ],
      en: [
        'A sequence that grows by one number with each correct round, shown one note per number',
        'A musical note played for every number, generated in the browser',
        'The keypad locks while the sequence plays, so nobody can jump the gun',
        'Game-over screen with the score and a name to save on the leaderboard',
        'Built for phones, with a big number pad made for touch',
      ],
    },
    engineering: {
      pt: [
        'React com TypeScript, criado com Create React App',
        'Sons sintetizados com Tone.js',
        'Pontuação e nome do jogador em estado global com Context API',
        'Rotas com React Router: início, jogo, fim de jogo e ranking',
        'Ranking salvo e lido numa API REST com Axios',
        'Estilos com styled-components e testes de ponta a ponta com Cypress',
      ],
      en: [
        'React with TypeScript, bootstrapped with Create React App',
        'Synthesised sounds with Tone.js',
        'Player name and score in global state with the Context API',
        'Routing with React Router: home, game, game over and leaderboard',
        'Leaderboard saved to and read from a REST API with Axios',
        'Styled with styled-components, with end-to-end tests in Cypress',
      ],
    },
    gallery: [
      {
        src: '/projects/jsg3nius/01-inicio.webp',
        kind: 'mobile',
        alt: { pt: 'Tela inicial do JSG3nius', en: 'JSG3nius home screen' },
        caption: { pt: 'Início — logo, acesso ao ranking e o botão para começar', en: 'Home — logo, leaderboard shortcut and the start button' },
      },
      {
        src: '/projects/jsg3nius/02-sequencia.webp',
        kind: 'mobile',
        alt: { pt: 'Jogo exibindo um número da sequência', en: 'Game showing a number from the sequence' },
        caption: { pt: 'Jogo — a sequência aparece número a número, cada um com sua nota', en: 'Game — the sequence appears one number at a time, each with its note' },
      },
      {
        src: '/projects/jsg3nius/03-fim.webp',
        kind: 'mobile',
        alt: { pt: 'Tela de fim de jogo com a pontuação', en: 'Game-over screen with the score' },
        caption: { pt: 'Fim de jogo — pontuação e nome para salvar no ranking', en: 'Game over — score and a name to save on the leaderboard' },
      },
    ],
    tags: ['React', 'TypeScript', 'Tone.js', 'styled-components', 'React Router', 'Axios', 'Cypress'],
    featured: true,
  },
  {
    slug: 'giro',
    index: '07',
    title: 'Giro na Conta',
    role: 'Mobile Developer',
    hue: 85,
    motif: 'brackets',
    summary: {
      pt: 'App Android para motoboy que mostra quanto sobrou de cada corre, por hora e por km, já sem gasolina e desgaste da moto.',
      en: 'Android app for delivery riders that shows what is really left from each shift, per hour and per km, after fuel and bike wear.',
    },
    description: {
      pt: 'App para motoboy e entregador saber quanto sobrou de verdade no fim do turno. A pessoa lança quanto ganhou em cada app e quantos km rodou, e o Giro desconta a gasolina, o desgaste da moto e os custos fixos na hora. Ele também cuida da manutenção: cada item tem seu intervalo, por km ou por tempo, e a tela inicial avisa quando a troca está chegando. Tudo fica no celular: sem cadastro, sem login e sem servidor.',
      en: 'An app that lets delivery riders see what is really left at the end of a shift. You log what you earned on each platform and how many km you rode, and Giro takes off fuel, bike wear and fixed costs right away. It also looks after maintenance: every item has its own interval, by km or by time, and the home screen warns you when a change is due. Everything stays on the phone: no sign-up, no login, no server.',
    },
    year: '2026',
    highlights: {
      pt: [
        'Lucro do dia já com gasolina, desgaste e gastos descontados, e quanto rendeu por hora e por km',
        'Semana dia a dia em gráfico, com deslizar para trocar de semana e comparação entre plataformas',
        'Manutenção por km, por tempo ou os dois — vale o que vencer primeiro — com alerta na tela inicial',
        'Custos fixos, como aluguel da moto, seguro e celular, divididos só pelos dias trabalhados',
        'Lançamento rápido com teclado próprio e cópia de segurança para levar ao celular novo',
      ],
      en: [
        'The day\'s profit after fuel, wear and expenses, plus what it paid per hour and per km',
        'The week day by day on a chart, swipe to change weeks, and platforms compared side by side',
        'Maintenance by km, by time or both — whichever comes first — with an alert on the home screen',
        'Fixed costs such as bike rental, insurance and phone split across working days only',
        'Fast entry with a custom keypad, and a backup to move everything to a new phone',
      ],
    },
    engineering: {
      pt: [
        'Cálculos de lucro, desgaste por km e próxima troca em funções puras, escritos com TDD',
        'Dia de trabalho que vira às 5h: o turno que passa da meia-noite cai no dia em que começou',
        'Rateio dos custos fixos pelo ritmo de dias trabalhados no mês, para o dia 1 não carregar o aluguel inteiro',
        'Divisão por zero vira "—" com o motivo, nunca um número inventado',
        'SQLite com migrations versionadas; a cópia de segurança restaura tudo numa transação e lê as colunas do esquema, não do arquivo',
        'Design próprio inspirado em sinalização de trânsito, com alvos de toque grandes e revisão de acessibilidade',
      ],
      en: [
        'Profit, wear-per-km and next-change maths in pure functions, written test-first',
        'A working day that turns over at 5 a.m.: a shift past midnight lands on the day it started',
        'Fixed costs spread by the month\'s pace of working days, so day 1 does not carry the whole rent',
        'Division by zero becomes "—" with the reason, never a made-up number',
        'SQLite with versioned migrations; backups restore everything in one transaction and take columns from the schema, not the file',
        'Its own design inspired by road signage, with large touch targets and an accessibility pass',
      ],
    },
    gallery: [
      {
        src: '/projects/giro/01-hoje.webp',
        kind: 'mobile',
        alt: { pt: 'Tela Hoje com o quanto sobrou no dia', en: 'Today screen with what was left for the day' },
        caption: { pt: 'Hoje — quanto sobrou, por hora, por km e a conta do dia', en: 'Today — what was left, per hour, per km and the day\'s maths' },
      },
      {
        src: '/projects/giro/02-historico.webp',
        kind: 'mobile',
        alt: { pt: 'Histórico da semana em gráfico de barras', en: 'Weekly history as a bar chart' },
        caption: { pt: 'Histórico — a semana dia a dia e os turnos de cada dia', en: 'History — the week day by day and each day\'s shifts' },
      },
      {
        src: '/projects/giro/03-moto.webp',
        kind: 'mobile',
        alt: { pt: 'Tela da moto com odômetro e itens de manutenção', en: 'Bike screen with odometer and maintenance items' },
        caption: { pt: 'Moto — odômetro e a próxima troca de cada item', en: 'Bike — odometer and the next change for each item' },
      },
      {
        src: '/projects/giro/04-lancar.webp',
        kind: 'mobile',
        alt: { pt: 'Menu de lançamento com turno, abastecer, gasto e consumo', en: 'Entry menu with shift, refuel, expense and fuel economy' },
        caption: { pt: 'Lançar — turno, abastecimento, gasto ou consumo a um toque', en: 'Log — shift, fill-up, expense or economy in one tap' },
      },
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Reanimated', 'Jest', 'AdMob', 'PostHog'],
    featured: true,
  },
]

export const projectBySlug = (slug?: string) => projects.find(p => p.slug === slug)
