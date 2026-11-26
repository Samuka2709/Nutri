/* =============================================================
   build.js — gera as páginas a partir de src/ e embute o CSS

   Fluxo de edição:
     • Textos e dados da profissional:  src/dados.js
     • Estrutura da página inicial:     src/pagina.html
     • Visual:                          css/style.css
     Depois rode:  node build.js

   Gera index.html (demo) e index-modelo.html (com [PREENCHER]) e
   embute o CSS minificado em todas as páginas, entre os marcadores
   <!-- CSS:INICIO --> e <!-- CSS:FIM -->. Não edite esses blocos à mão.
   ============================================================= */
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const { demo, modelo, POSTER_IMGS, U } = require('./src/dados.js');

/* ---------- Blocos repetidos ---------- */
const posters = (d) => d.posters.map((p, i) => {
  const id = POSTER_IMGS[i];
  return `          <li class="poster${p.light ? ' poster--light' : ''}">
            <div class="poster-frame">
              <img src="${U(id, 600, '4:5')}" srcset="${U(id, 400, '4:5')} 400w, ${U(id, 600, '4:5')} 600w, ${U(id, 900, '4:5')} 900w" sizes="(min-width: 1024px) 24vw, (min-width: 768px) 42vw, 74vw" width="600" height="780" loading="lazy" alt="${p.alt}">
              <span class="poster-bar" aria-hidden="true"><span>${d.iniciais}</span><i><b></b></i></span>
              <p class="poster-title" aria-hidden="true">${p.titulo}</p>
              <span class="poster-pill" aria-hidden="true">Saiba mais</span>
            </div>
            <h3 class="poster-name">${p.nome}</h3>
            <p class="poster-meta">${p.meta.filter(Boolean).join('<br>')}</p>
          </li>`;
}).join('\n');

const services = (d) => d.services.map((s) => `            <li><svg class="icon" aria-hidden="true"><use href="#${s.icon}"/></svg><div><h3>${s.titulo}</h3><p>${s.texto}</p></div></li>`).join('\n');

const processo = (d) => d.process.map(([t, x], i) => `            <li><svg class="star" aria-hidden="true"><use href="#i-star"/></svg><span class="process-num" aria-hidden="true">0${i + 1}</span><div><h3>${t}</h3><p>${x}</p></div></li>`).join('\n');

const bio = (d) => d.bio.map((p) => `            <p>${p}</p>`).join('\n');
const timeline = (d) => d.timeline.map(([a, t]) => `            <li><span class="tl-year">${a}</span><span class="tl-text">${t}</span></li>`).join('\n');
const modalidades = (d) => d.modalidades.map((m) => `                <option>${m}</option>`).join('\n');

const faq = (d) => d.faq.map(([q, a], i) => `          <div class="faq-item">
            <h3 class="faq-q"><button type="button" id="faq-q-${i + 1}" aria-expanded="false" aria-controls="faq-a-${i + 1}">${q}<span class="faq-icon" aria-hidden="true"></span></button></h3>
            <div class="faq-a" id="faq-a-${i + 1}" role="region" aria-labelledby="faq-q-${i + 1}"><div><p>${a}</p></div></div>
          </div>`).join('\n');

const jsonld = (d) => {
  const base = `https://${d.dominio}/`;
  const data = [
    { '@context': 'https://schema.org', '@type': 'Person', '@id': `${base}#profissional`, name: d.jsonld.person.name, jobTitle: 'Nutricionista', url: base, image: base + d.ogImage, ...(d.jsonld.person.sameAs.length ? { sameAs: d.jsonld.person.sameAs } : {}), hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registro profissional', name: d.jsonld.person.crn } },
    { '@context': 'https://schema.org', '@type': 'MedicalBusiness', name: `${d.nomeTxt} | Nutricionista`, url: base, telephone: d.jsonld.business.telephone, founder: { '@id': `${base}#profissional` }, address: { '@type': 'PostalAddress', streetAddress: d.jsonld.business.street, addressLocality: d.jsonld.business.city, addressRegion: d.jsonld.business.region, postalCode: d.jsonld.business.cep, addressCountry: 'BR' } },
  ];
  return JSON.stringify(data, null, 2).replace(/^/gm, '  ');
};

/* ---------- Monta uma página a partir do molde ---------- */
const render = (tpl, d) => {
  const blocks = {
    AVISO_MODELO: d.aviso, JSONLD: jsonld(d), POSTERS: posters(d), SERVICES: services(d), PROCESS: processo(d),
    BIO: bio(d), TIMELINE: timeline(d), FAQ: faq(d), MODALIDADES: modalidades(d), MAPA: d.mapa,
    LINK_ARTIGO: d.linkArtigo, AVISO_DEMO: d.avisoDemo,
  };
  let html = tpl.replace(/^\{\{([A-Z_]+)\}\}\n?/gm, (m, k) => (k in blocks ? (blocks[k] ? `${blocks[k]}\n` : '') : m));
  html = html.replace(/\{\{([A-Za-z]+)\}\}/g, (m, k) => {
    if (!(k in d)) throw new Error(`Campo ausente em src/dados.js: ${k}`);
    return d[k];
  });
  return html;
};

const tpl = fs.readFileSync(path.join(ROOT, 'src', 'pagina.html'), 'utf8').replace(/\r\n/g, '\n');
fs.writeFileSync(path.join(ROOT, 'index.html'), render(tpl, demo));
fs.writeFileSync(path.join(ROOT, 'index-modelo.html'), render(tpl, modelo));
console.log('✓ index.html e index-modelo.html gerados a partir de src/');

/* ---------- Embute o CSS em todas as páginas ---------- */
const PAGES = ['index.html', 'index-modelo.html', 'politica-de-privacidade.html', 'artigo-exemplo.html'];
const START = '<!-- CSS:INICIO (gerado por build.js a partir de css/style.css — não edite aqui) -->';
const END = '<!-- CSS:FIM -->';
const minify = (css) => css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')         // ":" fica de fora: ".a :focus" ≠ ".a:focus"
  .replace(/;}/g, '}')
  .replace(/url\(\.\.\/fonts\//g, 'url(fonts/')
  .trim();
const css = minify(fs.readFileSync(path.join(ROOT, 'css', 'style.css'), 'utf8'));
const block = `${START}\n  <style>${css}</style>\n  ${END}`;

for (const page of PAGES) {
  const file = path.join(ROOT, page);
  let html = fs.readFileSync(file, 'utf8');
  const re = /<!-- CSS:INICIO[\s\S]*?<!-- CSS:FIM -->/;
  const link = '<link rel="stylesheet" href="css/style.css">';
  if (re.test(html)) html = html.replace(re, () => block);
  else if (html.includes(link)) html = html.replace(link, () => block);
  else { console.error(`✗ ${page}: sem link do CSS nem bloco CSS:INICIO`); process.exitCode = 1; continue; }
  fs.writeFileSync(file, html);
  console.log(`✓ CSS embutido em ${page}`);
}
console.log(`CSS: ${(Buffer.byteLength(css) / 1024).toFixed(1)} KB`);
