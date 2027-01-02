const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, '_municipios/datos.json'), 'utf8'));
const analytics = fs.readFileSync(path.join(root, 'assets/js/analytics.js'), 'utf8');
const page = fs.readFileSync(path.join(root, 'assets/js/municipios.js'), 'utf8');
class Element {
  constructor() {
    this.events = {}; this.attrs = {}; this.classes = new Set(); this.clickCount = 0;
    this.classList = {
      add: k => this.classes.add(k),
      remove: k => this.classes.delete(k),
      toggle: (k, force) => {
        if (force === undefined ? !this.classes.has(k) : force) {this.classes.add(k); return true;}
        this.classes.delete(k); return false;
      }
    };
  }
  addEventListener(name, fn) { (this.events[name] ??= []).push(fn); }
  fire(name, args={}) { for (const fn of this.events[name] ?? []) fn.call(this, {preventDefault(){},...args}); }
  setAttribute(k,v) { this.attrs[k]=v; }
  getAttribute(k) { return this.attrs[k]; }
  click() {this.fire('click');}
  getBoundingClientRect() {return {top: this.top ?? 500};}
}
const cases = [
  ['index', {city:'Oriente Antioqueño', title:'Mariachi en Rionegro | Serenatas y Eventos - Mariachi Querétaro'}],
  ...Object.entries(data)
];
for (const [slug,info] of cases) {
  const ids = Object.fromEntries(['navbar','date','contactForm','closeReviewBanner','googleReviewBanner','cookieBanner','acceptCookies','rejectCookies'].map(x=>[x,new Element()]));
  const nav = new Element(), menu = new Element(), anchor = new Element(), target = new Element(), wa = new Element();
  const hero = new Element(), section = new Element(), card = new Element(), image = new Element(),
    text = new Element(), repertoire = new Element(), visible = new Element();
  for (const el of [section, card, image, text, repertoire]) el.top = 1000;
  const motionTargets = {'.about .section-header': [section, visible], '.service-card': [card],
    '.about-image': [image], '.about-text': [text], '.repertoire-category': [repertoire]};
  const observers = [];
  anchor.attrs.href='#repertorio';
  const docEvents = new Element(), winEvents = new Element();
  const sent=[], alerts=[], timers=[], tags=[], storage={};
  const title = info.title || 'Mariachi en '+info.city+', Antioquia | Serenatas - Mariachi Querétaro';
  const document = {
    title, body: {dataset:{municipio:info.city}},
    head: {appendChild: x=>tags.push(x)}, createElement: name=>({tagName:name}),
    getElementById: x=>ids[x],
    querySelector: x=>({'.nav-links':nav,'.mobile-menu':menu,'#repertorio':target,'.hero':hero}[x]),
    querySelectorAll: x=>x.includes('wa.me') ? [wa] : x.startsWith('a[') ? [anchor] :
      motionTargets[x.split(',')[0]] ?? [],
    addEventListener: docEvents.addEventListener.bind(docEvents)
  };
  const context = {
    document, console, Date, FormData: class {constructor(form){return Object.entries(form.values)}},
    scrollY: 0, scrollTo: args=>{context.lastScroll=args},
    localStorage: {getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},
    open: (...args)=>sent.push(args), alert:x=>alerts.push(x),
    addEventListener: winEvents.addEventListener.bind(winEvents),
    setTimeout: fn=>timers.push(fn), encodeURIComponent,
  };
  // Simular la API en los municipios; la portada comprueba el fallback sin IntersectionObserver.
  if (slug !== 'index') Object.assign(context, {
    innerHeight:600, matchMedia:()=>({matches:slug!=='cocorna'}),
    IntersectionObserver: class {
      constructor(callback){this.callback=callback;this.targets=new Set();observers.push(this);}
      observe(el){this.targets.add(el);}
      unobserve(el){this.targets.delete(el);}
    }
  });
  context.window=context;
  vm.createContext(context);
  vm.runInContext(analytics,context);
  vm.runInContext(page,context);
  if (slug !== 'index' && slug !== 'cocorna') {
    assert.equal(observers.length,2);
    const [reveal,decorations]=observers;
    assert.equal(reveal.targets.size,5); assert(!reveal.targets.has(visible));
    assert(!card.classes.has('mq-reveal-up'));
    reveal.callback([{target:card,isIntersecting:false}]); assert(!card.classes.has('mq-reveal-up'));
    reveal.callback([{target:card,isIntersecting:true}]); assert(card.classes.has('mq-reveal-up'));
    assert(!reveal.targets.has(card));
    reveal.callback([{target:image,isIntersecting:true},{target:text,isIntersecting:true},{target:repertoire,isIntersecting:true}]);
    assert(image.classes.has('mq-reveal-right'));assert(text.classes.has('mq-reveal-left'));assert(repertoire.classes.has('mq-reveal-zoom'));
    assert(decorations.targets.has(hero));
    decorations.callback([{target:hero,isIntersecting:false}]);assert(hero.classes.has('mq-motion-paused'));
    decorations.callback([{target:hero,isIntersecting:true}]);assert(!hero.classes.has('mq-motion-paused'));
  } else assert.equal(observers.length,0);
  docEvents.fire('DOMContentLoaded');
  assert.equal(context.dataLayer[0][2].analytics_storage,'denied');
  assert.equal(context.dataLayer[2][2].page_title,title);
  assert.equal(tags.length,0);
  timers.forEach(fn=>fn());
  assert.equal(tags.length,1);assert(tags[0].src.includes('G-RZECG7MLFJ'));
  winEvents.fire('load');assert.equal(tags.length,1);
  context.scrollY=80;winEvents.fire('scroll');assert(ids.navbar.classes.has('scrolled'));
  menu.click();assert(nav.classes.has('active'));assert.equal(menu.attrs['aria-expanded'],'true');
  anchor.click();assert(!nav.classes.has('active'));assert.equal(menu.attrs['aria-expanded'],'false');
  menu.click();assert(nav.classes.has('active'));docEvents.fire('keydown',{key:'Escape'});assert(!nav.classes.has('active'));
  ids.closeReviewBanner.click();assert(ids.googleReviewBanner.classes.has('hidden'));
  ids.rejectCookies.click();assert.equal(storage.analyticsConsent,'denied');assert(ids.cookieBanner.classes.has('hidden'));
  ids.acceptCookies.click();assert.equal(storage.analyticsConsent,'granted');
  assert(context.dataLayer.some(x=>x[0]==='consent'&&x[1]==='update'&&x[2].analytics_storage==='granted'));
  wa.click();assert(context.dataLayer.some(x=>x[1]==='whatsapp_click'&&x[2].event_label==='solicitud_mariachi'));
  const form=ids.contactForm;
  form.eventType={selectedOptions:[{text:'Cumpleaños'}]};
  form.values={name:'Prueba',phone:'3000000000',email:'',date:'2000-01-01',location:slug==='index'?'Rionegro, Llanogrande':info.city,message:'Prueba offline'};
  form.reset=()=>{form.resetDone=true};
  form.fire('submit');assert.equal(sent.length,0);assert(alerts.length);
  form.values.date=ids.date.min;form.fire('submit');
  assert.equal(sent.length,1);
  const url=new URL(sent[0][0]);assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/573012710046');
  assert(url.searchParams.get('text').includes('Solicitud de Mariachi - '+info.city));
  assert(url.searchParams.get('text').includes('*Ubicación:* '+form.values.location));
  assert(context.dataLayer.some(x=>x[1]==='whatsapp_click'&&x[2].event_label==='formulario_mariachi'));
  assert(form.resetDone);assert.equal(tags.length,1);
  console.log('PASS',slug);
}
