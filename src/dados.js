/* =============================================================
   DADOS DO SITE
   - demo: profissional fictícia, usada para apresentar o site (index.html)
   - modelo: mesma página com marcadores [PREENCHER] (index-modelo.html)
   Depois de editar, rode:  node build.js
   ============================================================= */
const F = (t) => `<span class="fill">${t}</span>`;          // marcador visível
const U = (id, w, ar) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}&ar=${ar}`;

/* Cartazes da faixa "Áreas de atuação" — fotos de EXEMPLO (Unsplash) */
const POSTER_IMGS = ['1543362906-acfc16c67564', '1505576399279-565b52d4ac71', '1546913830-dab67cd3d3d8', '1767277672167-18105701959b'];

const demo = {
  aviso: '',
  robots: '',
  seoTitle: 'Marina Alves | Nutricionista em Ilhéus',
  seoDesc: 'Marina Alves, nutricionista em Ilhéus, Bahia. Atendimento nutricional individualizado, presencial e online, que considera sua rotina, suas necessidades e seus objetivos.',
  dominio: 'samuka2709.github.io/Nutri',
  ogImage: 'img/og-nutricao.png',
  favicon: 'img/favicon-demo.svg',
  appleIcon: 'img/apple-touch-icon-demo.png',

  nome: 'Marina Alves', nomeTxt: 'Marina Alves', nomeCompleto: 'Marina Alves Duarte',
  iniciais: 'MA', inicial: 'M', iniciaisPontos: 'M.A.', monoA: 'M', monoB: 'A',
  assinatura: 'Marina<br>Alves',
  crn: 'CRN-5 00000',
  cidadeLabel: 'Ilhéus — BA', cidadeUF: 'Ilhéus · BA', bairroCidade: 'Centro, Ilhéus – BA',
  email: 'contato@marinaalves.com.br', emailHref: '#contato',
  instagram: '@marina.alves.nutri', instagramHref: '#contato',
  horario: 'Seg. a sex., 8h às 19h', horarioDias: '1-5', horarioHoras: '8-19',
  modalidadePresencial: 'Presencial no Centro de Ilhéus', modalidadeOnline: 'Online para todo o Brasil',
  modalidades: ['Presencial', 'Online'],
  sla: 'Respondo em até 1 dia útil.',
  filosofia: 'Comer bem não é seguir regras perfeitas. É encontrar o que faz sentido para você.',
  fotoConsultorioAlt: 'Sala de atendimento clara, com mesa de madeira e planta',

  bio: [
    'Sou nutricionista e acredito que comer bem precisa caber na vida real. Antes de qualquer orientação, quero entender sua rotina, seus horários, suas preferências e o que a comida representa para você.',
    'No consultório, no Centro de Ilhéus, e nos atendimentos online, construímos juntos um plano possível, com ajustes ao longo do caminho e espaço para conversar sobre as dificuldades que aparecem.',
  ],
  timeline: [
    ['2015', 'Bacharelado em Nutrição'],
    ['2016', 'Início do atendimento em consultório próprio'],
    ['2017', 'Especialização em Nutrição Clínica'],
    ['2020', 'Especialização em Comportamento Alimentar'],
  ],
  posters: [
    { nome: 'Nutrição clínica', meta: ['Diabetes, hipertensão', 'e saúde intestinal'], titulo: 'Cuidado<br>clínico', alt: 'Verduras e legumes verdes sobre fundo claro' },
    { nome: 'Saúde da mulher', meta: ['Ciclo, gestação', 'e menopausa'], titulo: 'Em cada<br>fase', alt: 'Salada em camadas em pote de vidro', light: true },
    { nome: 'Comportamento alimentar', meta: ['Relação com a comida', 'sem culpa'], titulo: 'Comer<br>com calma', alt: 'Salada servida em tigela escura' },
    { nome: 'Atendimento online', meta: ['Videochamada', 'para todo o Brasil'], titulo: 'De onde<br>você estiver', alt: 'Mesa com tigelas de café da manhã vista de cima' },
  ],
  services: [
    { icon: 'i-clipboard', titulo: 'Consulta nutricional', texto: 'Avaliação completa e plano alimentar individualizado.' },
    { icon: 'i-route', titulo: 'Acompanhamento', texto: 'Retornos a cada 30 a 45 dias para ajustar o plano.' },
    { icon: 'i-pin', titulo: 'Presencial', texto: 'Consultório no Centro de Ilhéus, com hora marcada.' },
    { icon: 'i-video', titulo: 'Online', texto: 'Por videochamada, para qualquer lugar do Brasil.' },
  ],
  process: [
    ['Primeiro contato', 'Você conhece as opções e tira suas dúvidas.'],
    ['Consulta', 'Uma hora de conversa e avaliação nutricional.'],
    ['Planejamento', 'Orientações construídas para a sua rotina.'],
    ['Acompanhamento', 'Ajustes nos retornos, no seu ritmo.'],
  ],
  faq: [
    ['Como funciona a primeira consulta?', 'A primeira consulta dura cerca de uma hora. Conversamos sobre sua rotina, seu histórico de saúde e seus objetivos, e faço a avaliação nutricional. O plano alimentar é enviado em até 5 dias úteis.'],
    ['O que levar na primeira consulta?', 'Exames recentes, se tiver, a lista de medicamentos e suplementos em uso, suas dúvidas anotadas e roupa confortável para a avaliação.'],
    ['Quais modalidades de atendimento são oferecidas?', 'Atendo presencialmente no Centro de Ilhéus, na Bahia, e online, por videochamada, para qualquer lugar do Brasil.'],
    ['Como posso agendar uma consulta?', 'Pelo WhatsApp ou pelo formulário da seção Contato. Os horários disponíveis são enviados por mensagem e a consulta é confirmada na véspera.'],
    ['O atendimento possui acompanhamento?', 'Sim. Os retornos acontecem a cada 30 a 45 dias e servem para ajustar o plano à sua rotina. Entre as consultas, você pode tirar dúvidas pelo WhatsApp.'],
    ['Onde fica o consultório?', 'No Centro de Ilhéus, perto da orla. O endereço completo é enviado na confirmação da consulta.'],
  ],
  mapa: `          <div class="map">
            <iframe src="https://www.google.com/maps?q=Centro,+Ilh%C3%A9us+-+BA&amp;z=15&amp;output=embed" title="Mapa da região do consultório, no Centro de Ilhéus, Bahia" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>`,
  linkArtigo: '        <a href="artigo-exemplo.html">Leitura: organização da rotina</a>',
  avisoDemo: '    <p class="container demo-note">Site demonstrativo. Profissional, fotos e dados são fictícios.</p>',
  jsonld: {
    person: { name: 'Marina Alves Duarte', crn: 'CRN-5 00000', sameAs: [] },
    business: { telephone: '+5573900000000', street: 'Centro', city: 'Ilhéus', region: 'BA', cep: '45653-000' },
  },
};

const P = (t) => `[PREENCHER: ${t}]`;
const modelo = {
  aviso: '  <!-- MODELO COM MARCADORES [PREENCHER] — gerado por build.js a partir de src/. Para usar com uma cliente, preencha src/dados.js (bloco "modelo") ou edite este arquivo e renomeie para index.html. -->\n  <meta name="robots" content="noindex">',
  seoTitle: `${P('Nome')} | Nutricionista em ${P('Cidade')}`,
  seoDesc: `${P('Nome')}, nutricionista em ${P('Cidade')}. Atendimento nutricional individualizado, que considera sua rotina, suas necessidades e seus objetivos.`,
  dominio: P('dominio'),
  ogImage: 'img/og-profissional.jpg',
  favicon: 'img/favicon.svg',
  appleIcon: 'img/apple-touch-icon.png',

  nome: F(P('Nome')), nomeTxt: P('Nome'), nomeCompleto: F(P('Nome completo')),
  iniciais: '✦', inicial: '✦', iniciaisPontos: F(P('iniciais')), monoA: '✦', monoB: '✦',
  assinatura: F(P('Nome')),
  crn: `CRN-${F(P('região e número'))}`,
  cidadeLabel: F(P('Cidade — UF')), cidadeUF: F(P('Cidade · UF')), bairroCidade: F(P('Bairro, Cidade – UF')),
  email: F(P('e-mail')), emailHref: `mailto:${P('email')}`,
  instagram: F(P('@usuario')), instagramHref: `https://www.instagram.com/${P('usuario')}`,
  horario: F(P('dias e horários')), horarioDias: '1-5', horarioHoras: '8-19',
  modalidadePresencial: F(P('Presencial: endereço')), modalidadeOnline: F(P('Online: abrangência')),
  modalidades: [P('Presencial'), P('Online')],
  sla: F(P('prazo de resposta, ex.: Respondo em até 1 dia útil.')),
  filosofia: F(P('frase curta sobre a filosofia de trabalho')),
  fotoConsultorioAlt: P('descrição da foto'),

  bio: [F(P('apresentação profissional em primeira pessoa — 2 ou 3 parágrafos curtos, em tom próximo e humano.'))],
  timeline: [[F(P('ano')), F(P('graduação'))], [F(P('ano')), F(P('especialização'))], [F(P('ano')), F(P('especialização ou marco'))], [F(P('ano')), F(P('marco profissional'))]],
  posters: [0, 1, 2, 3].map((i) => ({ nome: F(P('área de atuação')), meta: [F(P('detalhe')), ''], titulo: P('título curto'), alt: P('descrição da foto'), light: i === 1 })),
  services: [
    { icon: 'i-clipboard', titulo: F(P('serviço')), texto: F(P('descrição curta')) },
    { icon: 'i-route', titulo: F(P('serviço')), texto: F(P('descrição curta')) },
    { icon: 'i-pin', titulo: F(P('modalidade presencial')), texto: F(P('endereço ou região')) },
    { icon: 'i-video', titulo: F(P('modalidade online')), texto: F(P('como funciona')) },
  ],
  process: [
    ['Primeiro contato', 'Você conhece as opções e tira suas dúvidas.'],
    ['Consulta', F(P('como funciona o primeiro encontro'))],
    ['Planejamento', F(P('como as orientações são construídas'))],
    ['Acompanhamento', F(P('como funciona a continuidade'))],
  ],
  faq: [
    ['Como funciona a primeira consulta?', F(P('duração, o que é conversado e o que a pessoa recebe'))],
    ['O que levar na primeira consulta?', F(P('orientação da profissional'))],
    ['Quais modalidades de atendimento são oferecidas?', F(P('presencial, online ou ambas'))],
    ['Como posso agendar uma consulta?', `Pelo WhatsApp ou pelo formulário da seção Contato. ${F(P('detalhes sobre horários e confirmação'))}`],
    ['O atendimento possui acompanhamento?', F(P('como funciona o retorno'))],
    ['Onde fica o consultório?', F(P('endereço e pontos de referência'))],
  ],
  mapa: `          <!-- Mapa: somente se houver atendimento presencial. Descomente e cole o src do Google Maps (Compartilhar > Incorporar).
          <div class="map"><iframe src="${P('URL de incorporação do Google Maps')}" title="Mapa com a localização do consultório" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
          -->`,
  linkArtigo: '',
  avisoDemo: '',
  jsonld: {
    person: { name: P('Nome completo'), crn: `CRN-${P('região e número')}`, sameAs: [`https://www.instagram.com/${P('usuario')}`] },
    business: { telephone: `+55${P('DDD+numero')}`, street: P('rua e número'), city: P('cidade'), region: P('UF'), cep: P('CEP') },
  },
};

module.exports = { demo, modelo, POSTER_IMGS, U };
