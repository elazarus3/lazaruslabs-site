import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

const base = 'https://www.lazaruslabs.app';
const guides = [
 ['Zepbound','The single-dose pen, vial and KwikPen have separate price terms. Check the form on your prescription before comparing an offer with your pharmacy quote.',
 'Does a savings card count as a cash price?', 'An offer for people with commercial insurance that excludes a drug can still require an insurance plan. If you pay without insurance, start with the self-pay rows. Ask whether a late refill changes the next price and whether supplies cost extra.'],
 ['Wegovy','Compare injection, HD injection and tablet prices separately. The price for an introductory fill can be different from the amount you pay for later refills.',
 'What will I pay after an introductory offer?', 'Ask the pharmacy for the first fill and the first regular refill on the same prescription. Check the eligibility dates, including when the pharmacy must receive and ship the order. For a budget, use the regular price for fills outside the offer.'],
 ['Ozempic','For an injection, check the exact pen and how many days the prescription covers. For tablets, compare the strength and number of tablets. A price for one form does not apply to another.',
 'How can I compare a pharmacy quote with a delivery price?', 'Ask for the total after fees for the same product, strength and quantity. Check whether the quote applies to a new patient or a refill. If the supply periods differ, divide each total by its days of supply to compare cost per day.'],
 ['Mounjaro','A four-week fill covers 28 days. For budgeting, 13 such fills cover 364 days. Counting only 12 fills can leave nearly a month out of your estimate.',
 'What does a 28-day price mean per month?', 'If your prescription calls for a refill every 28 days at the same price, multiply the quoted price by 13 and divide by 12 for an approximate monthly budget. Ask about delivery fees and taxes. Prices for Zepbound do not establish the cost of Mounjaro.']
];
const slug = name => name.toLowerCase()+'-cost';
const nav = current => guides.filter(([name])=>name!==current).map(([name])=>'<a href="/'+slug(name)+'">'+name+' cost</a>').join(' · ');
export async function buildGuides(dir) {
 const hub = await readFile(join(dir,'pricing.html'),'utf8');
 const rows = [...hub.matchAll(/<tr>\s*<th scope="row">([^<]+)<\/th>(.*?)<\/tr>/gs)];
 const head = hub.slice(0,hub.indexOf('<main'));
 const paths = ['/', '/pricing','/support','/privacy','/delete-my-data'];
 for(const [name,lead,question,answer] of guides) {
  const path = '/'+slug(name);
  paths.push(path);
  const cards = rows.filter(([,label])=>label.split(' ').includes(name)).map(([,label,cells])=>{
   const data = [...cells.matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map(m=>m[1]);
   if(data.length!==4 || !data[2].includes('https://')) throw new Error('Check source for '+label);
   return `<article class="card"><h3 style="margin-top:0">${label}</h3><p>${data[0]} · ${data[3]}</p><p><strong>${data[1]}</strong></p><div>${data[2]}</div></article>`;
  });
  if(!cards.length) throw new Error('Missing pricing for '+name);
  const title = name+' cost without insurance and refill prices | Clicksy';
  const desc = 'Check U.S. '+name+' self-pay prices, package details and eligibility. See the source and review date, then compare your refill quote.';
  const page = head.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
   .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]+"/g,'$1'+desc+'"')
   .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]+"/g,'$1'+title+'"')
   .replaceAll(base+'/pricing"',base+path+'"');
  await writeFile(join(dir,slug(name)+'.html'),page+`<main class="wrap">
  <p><a href="/pricing">All medication prices</a> / ${name}</p>
  <h1>${name} cost without insurance</h1>
  <p class="lede">${lead}</p>
  <h2>U.S. prices and offer terms</h2>
  <p>Prices vary by pharmacy, location and eligibility. Check the date and follow the manufacturer link for current terms before filling.</p>
  <div class="grid">${cards.join('')}</div>
  <h2>${question}</h2><p>${answer}</p>
  <h2>What if I have insurance?</h2><p>Ask the pharmacy for the total using your plan and a separate cash quote. Ask your insurer whether a cash purchase counts toward your deductible. Confirm any treatment changes with your prescriber.</p>
  <div class="key"><p><strong>Track the cost of your refills</strong></p><p>Use Clicksy to log prescribed doses, set reminders and compare estimated costs on Android.</p><a class="install" href="https://play.google.com/store/apps/details?id=com.clicksy.app&amp;referrer=utm_source%3Dlazaruslabs%26utm_medium%3Dwebsite%26utm_campaign%3Dguide">Get Clicksy on Google Play</a></div>
  <h2>More price guides</h2><p>${nav(name)}</p>
  <footer class="foot"><a href="/">Clicksy GLP-1 tracker</a> · <a href="/support">Support</a> · <a href="/privacy">Privacy</a><p>Clicksy provides estimates and does not sell or prescribe medication.</p></footer>
  </main></body></html>`);
 }
 await writeFile(join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'<url><loc>'+base+path+'</loc></url>').join('\n')+'\n</urlset>\n');
 await writeFile(join(dir,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
}
