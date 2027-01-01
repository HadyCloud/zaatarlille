import { CONFIG } from '../data.js';
import { t } from '../i18n.js';
import { esc } from '../format.js';
import { gsap, reveals } from '../motion.js';

// Publisher, host and the visitor's data. Every fact comes from CONFIG: a missing one shows as [FIELD].
const ltr = (text) => `<bdi dir="ltr">${esc(text)}</bdi>`;
const link = (url, text) => `<a href="${esc(url)}">${ltr(text)}</a>`;
const site = (url) => link(url, url.replace('https://', ''));
const facts = (rows) => `<dl class="legal__facts">${rows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const texts = (list) => list.filter(Boolean).map((text) => `<p>${esc(text)}</p>`).join('');
const block = (id, title, content) => `<section class="legal__block" aria-labelledby="legal-${id}">
      <h2 class="h" id="legal-${id}">${esc(title)}</h2>
      <div class="legal__body">${content}</div>
    </section>`;

export function render() {
  const d = t();
  const l = d.legal;
  const { address, phone, email, legal } = CONFIG;
  const { host, mediator } = legal;
  const capital = new Intl.NumberFormat(d.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(legal.capital);
  return `<div class="sec sec--tight t-paper infos-main legal">
      <div class="wrap">
        <h1 class="h h--l" tabindex="-1">${l.title}</h1>
        ${block('publisher', l.publisher, facts([
          [l.company, `${ltr(legal.company)}<br>${esc(l.companyLine.replace('{form}', legal.form).replace('{capital}', capital))}`],
          [l.seat, `${ltr(address.street)}<br>${ltr(`${address.postcode} ${address.city}`)}`],
          [l.siret, ltr(legal.siret)],
          [l.register, ltr(legal.rcs)],
          [l.vat, ltr(legal.vat)],
          [l.director, esc(l.directorRole.replace('{name}', legal.publisher))],
          [l.phone, link(`tel:${phone.tel}`, phone.display)],
          [l.email, email ? link(`mailto:${email}`, email) : ltr('[EMAIL]')],
        ]))}
        ${block('host', l.host, facts([
          [l.hostName, ltr(host.name)],
          [l.address, ltr(host.address)],
          [l.phone, link(`tel:${host.phone.tel}`, host.phone.display)],
          [l.website, site(host.url)],
        ]))}
        ${block('ip', l.ip, texts(l.ipTexts))}
        ${block('data', l.data, texts([l.dataIntro, ...l.dataTexts]))}
        ${block('cookies', l.cookies, texts(l.cookiesTexts))}
        ${block('reviews', l.reviews, texts([l.reviewsText]))}
        ${block('mediation', l.mediation, texts([l.mediationText]) + facts([
          [l.mediator, mediator ? `${ltr(mediator.name)}<br>${ltr(mediator.address)}<br>${site(mediator.url)}` : ltr('[MEDIATEUR]')],
        ]) + texts([l.prevail]))}
      </div>
    </div>`;
}

export function mount(root) {
  const ctx = gsap.context(() => reveals(root), root);
  return { cleanup: () => ctx.revert() };
}
