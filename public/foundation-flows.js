;(() => {
  const merchant = 'https://razorpay.me/@skymeredianfoundation';
  const qr = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXIAAAFyAQAAAADAX2ykAAACUklEQVR42u2bPYrsMBCEv34STCjDHEi+2fKOtDewjzIHGJDDAZvaQJJnNthgkwUNrcAGuaIq+qdasonfrPUfv1uOd7zjHe94xzv+J7y1FYEtYvO5N2/92+x8jovPkqQCrNNhsJlpIQgIkiQ5n0PiY3tvE+RPMACBsKzDxAYGYXc+3wUfZGYR/Z+CWlZ2fkaP3+dKBQEY6YjO55vgk6QFIN/MbOYw8u1S9yTtzufQ+NXMzKaWn2G71IbKZo7aPjufA+fnb0PKw9oj7bXTcj7HxVPNTy4tdLWkMxen7plOk6TF+RxR3+Z1015rrVSa9a3CZ0nVIru+A+ubS1DXt6vaNJfH79D61g45SfXRArZlai2nyK7vkP2Vke5onWNVVKuFXet0781Vb6edz2HjtwVsNbxLaj3XS6b2+jty/BL2NoQu191yOWIdQpMEq4Vdzue4+gKHNa+bdmC7yvLSv9WTBudzXP9bHW4Jek4qtaTWeGlx/zt6/Ka7QXqY4IgiFSyXdr5guVxp4ex8Dqlv/ryIde5TZzC0WpCR7t9GmM7nsHj70MOgTzrsowC55uyHny8MXX+f93PyWXCfk+hzSOn1d8z83JJvElbPB1PB8u1Sm2hbJ+dzdP8LQJ1axbaTHgbbdcfvX42OP/OzzYTTFdHscNbD78eOjd/OG85bv6uxTkGsZgZbdD7H9r/PlQpGKrJ8izt5Abz+vpG+HFFwxF5/m7buf9/AHwW1WWTh5RKHn/8Or2/vn/v5fgnq82e9/KTi+o6GN/+/2/GOd7zjHe/4P8d/AUewt3njF9unAAAAAElFTkSuQmCC';
  const goals = {
    'water-for-resilient-villages': '₹4,80,000',
    'classrooms-without-limits': '₹3,20,000',
    'green-livelihoods-for-women': '₹3,00,000'
  };
  const setText = (element, value) => {
    if (element && element.textContent !== value) element.textContent = value;
  };
  const hide = element => {
    if (element) element.style.display = 'none';
  };
  function action(url, text, className) {
    const a = document.createElement('a');
    a.href = url;
    a.textContent = text;
    a.className = className;
    return a;
  }
  function scanPanel(main) {
    const aside = main.querySelector('aside');
    if (!aside || aside.querySelector('#scan-to-donate') || !main.querySelector('form')) return;
    const panel = document.createElement('div');
    panel.id = 'scan-to-donate';
    panel.style.cssText = 'background:#092839;color:#fff;padding:22px 16px;text-align:center;border-radius:16px;scroll-margin-top:125px;line-height:1.5';
    panel.innerHTML = '<h2 style="font-size:24px;font-weight:700">Scan to donate</h2><p style="font-size:14px;color:#c6e7e2;margin:5px auto 14px">Skymeredian Foundation · Razorpay.me</p><img width="185" height="185" alt="QR code for Skymeredian Foundation on Razorpay.me" style="margin:auto;width:185px;max-width:100%;height:auto;image-rendering:pixelated"><p style="font-size:14px;margin:14px auto 12px;max-width:38ch">Scan with your phone camera or open the link below. Enter your donation amount on Razorpay.</p>';
    const image = panel.querySelector('img');
    image.onerror = () => hide(image);
    image.src = qr;
    const pay = action(merchant,'Open Razorpay.me ↗','');
    pay.target = '_blank';
    pay.rel = 'noopener noreferrer';
    pay.style.cssText = 'display:inline-block;background:#ffb342;color:#0a2332;border-radius:8px;font-weight:700;padding:11px 20px';
    const note = document.createElement('p');
    note.style.cssText = 'font-size:13px;color:#d3e8e9;margin:15px auto 0;max-width:44ch';
    note.textContent = 'Choose one payment method. For a website acknowledgement, use the donation form. For QR payments, keep your Razorpay payment ID.';
    panel.append(pay,note);
    hide(aside.children[0]);
    hide(aside.children[1]);
    aside.prepend(panel);
    aside.style.position = 'static';
    const title = main.querySelector('h1');
    setText(title,'Donate to Skymeredian Foundation');
    setText(title?.nextElementSibling,'Make a one-time donation in Indian rupees. Domestic donations only. We do not offer an 80G tax benefit.');
    const tech = [...main.querySelectorAll('p')].find(p=>p.textContent.startsWith('Checkout configuration'));
    if (tech) setText(tech,'Choose the donation form or scan the QR code.');
    for (const p of main.querySelectorAll('p')) {
      if (p.textContent === 'durable records') setText(p,'donation form');
      if (p.textContent === 'Configured') setText(p,'Online');
      if (p.textContent === 'supported scope') setText(p,'one-time gifts');
    }
    const extra = main.querySelector('section:nth-child(3)');
    if (extra?.textContent.includes('fails closed')) {
      setText(extra.querySelector('h2'),'How your donation is confirmed');
      for (const p of extra.querySelectorAll('p')) {
        if (p.textContent.startsWith('These controls')) setText(p,'For donations made using the website form, we confirm payment with Razorpay before issuing an acknowledgement.');
      }
    }
    if (location.hash === '#scan-to-donate') requestAnimationFrame(()=>panel.scrollIntoView());
  }
  function campaigns(main) {
    const slug = location.pathname.split('/')[2];
    const goalsFor = element => goals[element.querySelector('a[href^="/campaigns/"]')?.pathname.split('/')[2]];
    for (const p of main.querySelectorAll('p')) {
      const s = p.textContent.trim();
      if (s==='raised across live campaigns') hide(p.parentElement.parentElement);
      if (s.startsWith('Choose one-time or recurring')) setText(p,'Make a one-time domestic donation through our donation form.');
      if (!s.startsWith('raised of ₹')) continue;
      const card = p.closest('article');
      const goal = card ? goalsFor(card) : goals[slug];
      const amount = p.previousElementSibling;
      if (goal) {
        setText(amount,goal);
        setText(p,'Campaign goal');
      } else {
        hide(amount);
        hide(p);
      }
      if (card) hide(p.parentElement.nextElementSibling);
    }
    for (const span of main.querySelectorAll('span')) {
      if (span.textContent.trim()==='Campaign funded') hide(span.parentElement.parentElement);
      if (/^[\d,]+ (supporters|days left)$/.test(span.textContent.trim())) hide(span);
    }
    for (const a of main.querySelectorAll('a[href^="mailto:?"]')) {
      const full = location.origin + location.pathname;
      a.href = 'mailto:?subject='+encodeURIComponent(document.title)+'&body='+encodeURIComponent(full);
    }
    const support = main.querySelector('aside a[href*="campaign-support"]');
    if (support && !main.querySelector('#general-gift')) {
      const gift = action('/donate','Donate to the foundation',support.className);
      gift.id = 'general-gift';
      support.before(gift);
      setText(support,'Ask about this campaign');
      const hint = support.parentElement.querySelector('a[href^="mailto:"] + p');
      setText(hint,'For a gift dedicated to this campaign, contact the team before paying.');
    }
  }
  function events(main) {
    const cards = [...main.querySelectorAll('article')].filter(e=>e.querySelector('button')?.textContent.includes('Reserve your place'));
    const expired = cards.filter(e=>[...e.querySelectorAll('p,time')].some(p=>{
      const date=p.textContent.trim();
      return /^\d{1,2} [A-Za-z]{3,9} \d{4}$/.test(date) && Date.parse(date+' 23:59:59 GMT+0530') < Date.now();
    }));
    if (!expired.length) return;
    if (expired.length === cards.length) {
      const title = main.querySelector('#upcoming-events h2');
      setText(title,'Past events');
      setText(title?.previousElementSibling,'Event archive');
      setText(title?.nextElementSibling,'Looking for the next gathering? Contact us for dates or request a recap below.');
      setText(main.querySelector('a[href="#upcoming-events"]'),'Browse past events');
      for (const p of main.querySelectorAll('p,span')) {
        if(p.textContent.trim().toLowerCase()==='next gathering') setText(p,'Past gathering');
      }
      const more=main.querySelector('a[href*="event=the-long-table"]');
      if(more){more.href='/contact?subject=events';setText(more,'Ask about future events');}
    }
    for (const card of expired) {
      const button = card.querySelector('button');
      button.replaceWith(action('/contact?subject=events','Request a recap →',button.className));
    }
  }
  function refresh() {
    const main = document.querySelector('main');
    if (!main) return;
    const path=location.pathname;
    if (path==='/donate') scanPanel(main);
    if (path==='/campaigns' || path.startsWith('/campaigns/')) campaigns(main);
    if (path==='/events') events(main);
    if (path==='/') {
      const anchor=main.querySelector('a[data-connected]');
      if (anchor && !main.querySelector('#qr-choice')) {
        const choice=action('/donate#scan-to-donate','Scan a QR code instead →','');
        choice.id='qr-choice';
        choice.style.cssText='display:block;text-align:center;color:#ffcf87;margin-top:18px;font-size:15px;font-weight:600;padding:8px';
        anchor.parentElement.append(choice);
      }
      for (const span of main.querySelectorAll('article span')) {
        if (/^\d+ days remaining$/.test(span.textContent.trim())) hide(span);
      }
      for(const title of main.querySelectorAll('h2')) {
        if(title.textContent.trim()==='Upcoming moments.') setText(title,'Past gatherings');
      }
    }
    for(const p of document.querySelectorAll('footer p')) {
      if(p.textContent.includes('Use the managed contact form')) {
        p.replaceChildren(action('/contact','Contact the team','underline'),document.createElement('br'),action('mailto:skymeredianfoundation@gmail.com','skymeredianfoundation@gmail.com','break-all'));
      }
    }
  }
  const observer = new MutationObserver(records=>{
    if(records.some(record=>Array.from(record.addedNodes).some(node=>node.nodeType===1))) refresh();
  });
  observer.observe(document.documentElement,{childList:true,subtree:true});
  refresh();
})();

;(() => {
  if (document.getElementById('sky-donation-design')) return;
  const style = document.createElement('style');
  style.id = 'sky-donation-design';
  style.textContent = "\n:root {--sky-ink:#092436;--sky-amber:#ffb342;--sky-teal:#075e58}\n.sky-strip{display:flex;align-items:center;justify-content:center;gap:12px;font-size:13px;font-weight:600;background:var(--sky-teal);color:white;padding:8px 15px;text-align:center;min-height:36px}\n.sky-strip a{color:#ffdb9d;text-decoration:underline;text-underline-offset:3px}\nbody:has(.sky-strip) header.fixed{background:#fff;color:var(--sky-ink);border:0;box-shadow:0 2px 18px #0924360b}\nheader.fixed .brand-logo{width:clamp(150px,14vw,185px)}\nheader.fixed .brand-light-img{display:block!important}\nheader.fixed .brand-dark-img{display:none!important}\nheader.fixed nav>div>button,header.fixed nav>a,header.fixed a[href=\"/sign-in\"]{color:var(--sky-ink)!important}\nheader.fixed a[href=\"/donate\"],.sky-give{background:var(--sky-amber)!important;color:var(--sky-ink)!important;border-radius:999px!important;box-shadow:none!important;min-height:44px;padding-inline:22px;font-weight:750}\n.sky-give{display:inline-flex;align-items:center;justify-content:center;gap:16px;padding:8px 9px 8px 22px;line-height:1.3;font-size:15px;transition:background .2s}\n.sky-give:after{content:\"↗\";border-radius:50%;background:var(--sky-ink);color:white;display:grid;place-items:center;width:32px;height:32px;font-size:19px}\n.sky-give:hover,header.fixed a[href=\"/donate\"]:hover{background:#ffca72!important}\n.sky-give:focus-visible,.sky-close:focus-visible{outline:3px solid #009d92;outline-offset:4px}\nmain h1,main h2,main h3{letter-spacing:-.045em;text-wrap:balance}\nmain h2{line-height:1.09}\nmain p{text-wrap:pretty}\nmain .section-space{padding-block:clamp(60px,7vw,112px)}\nmain .content-auto{content-visibility:visible}\nmain:has(>#impact)>section:first-child{min-height:0;background:#082138}\nmain:has(>#impact)>section:first-child>div:nth-child(2){background:linear-gradient(180deg,#051a2f52,#041b2e8c 56%,#041b2ec4)}\nmain:has(>#impact)>section:first-child>div:nth-child(3){background:linear-gradient(90deg,#041a302e,transparent,#041a302e)}\nmain:has(>#impact)>section:first-child>div:nth-child(4),main:has(>#impact)>section:first-child :is(.mt-12.flex,a[href=\"#impact\"]),main:has(>#impact)>section:nth-child(2).backdrop-blur-sm{display:none}\nmain:has(>#impact)>section:first-child .page-shell{min-height:clamp(690px,96svh,920px);padding-block:193px 82px;text-align:center}\nmain:has(>#impact)>section:first-child .page-shell>.w-full>div{margin:auto;max-width:1160px}\nmain:has(>#impact)>section:first-child .border-l-2{border:0;padding:0;font-size:13px;letter-spacing:.16em;color:#fff}\nmain:has(>#impact) h1{font-size:clamp(60px,7.3vw,114px);font-weight:750;line-height:1.02;letter-spacing:-.062em;margin:22px auto 0}\nmain:has(>#impact) h1 span:first-child,main:has(>#impact) h1 span:nth-child(2){display:inline}\nmain:has(>#impact) h1 span:nth-child(2):before{content:\" \"}\nmain:has(>#impact) h1 span:last-child{color:#ffca78;background:none;-webkit-text-fill-color:currentColor}\nmain:has(>#impact)>section:first-child p{margin:27px auto 0;max-width:660px;color:white;font-size:clamp(16px,1.5vw,21px);line-height:1.55}\nmain:has(>#impact)>section:first-child .mt-8.flex{justify-content:center;align-items:center;gap:20px}\nmain:has(>#impact)>section:first-child a[href=\"/donate\"]{background:white!important;color:var(--sky-ink);box-shadow:none}\nmain:has(>#impact)>section:first-child a[href=\"/donate\"] svg{display:none}\nmain:has(>#impact)>section:first-child a[href=\"/contact\"]{background:none;border:0;color:white;text-decoration:underline;text-underline-offset:5px}\nmain:has(>#impact)>section:nth-child(5){background:#eef6f3;color:var(--sky-ink)}\n.sky-card{border-radius:22px!important;background:#fff!important;color:var(--sky-ink)!important;box-shadow:0 12px 36px #0c34340d;border:1px solid #12363614!important;overflow:hidden;display:flex;flex-direction:column}\n.sky-card :is(h2,h3){font-size:clamp(22px,2vw,31px);color:var(--sky-ink)!important;line-height:1.15}\n.sky-card p{color:#354e59!important}\n.sky-card .sky-give{width:100%;justify-content:space-between;margin-top:18px}\n.sky-card>a.sky-give{width:calc(100% - 48px);margin:0 24px 24px}\n.sky-cover{background-position:center!important;background-size:cover!important;min-height:230px!important}\n.sky-cover>div.absolute{display:none}\n.sky-cover>div.relative span{background:#092436db;color:white}\n.sky-card .sky-detail{background:none!important;border:0;color:var(--sky-teal)!important;text-decoration:underline;text-underline-offset:4px;min-height:30px;padding:0;justify-content:start}\n.sky-program{display:flex;flex-direction:column;gap:10px;min-width:0}\n.sky-program>a:first-child{flex:1}\n.sky-program .sky-give{align-self:start}\nmain:not(:has(>#impact))>section:first-child:has(h1){background:linear-gradient(112deg,#e2f2ee,#faf9f1 83%);color:var(--sky-ink);padding-top:clamp(162px,13vw,210px);padding-bottom:clamp(50px,6vw,90px)}\nmain:not(:has(>#impact))>section:first-child h1{font-size:clamp(40px,4.5vw,78px);line-height:1.05;color:var(--sky-ink)}\nmain:not(:has(>#impact))>section:first-child h1+p{color:#304b58}\nmain:not(:has(>#impact))>section:first-child>.absolute{display:none}\nmain:not(:has(>#impact))>section:first-child nav{color:var(--sky-ink)}\nmain:not(:has(>#impact))>section:first-child nav+div.grid:has(>div:last-child:not(:has(*))){grid-template-columns:1fr;text-align:center;justify-items:center}\nmain:not(:has(>#impact))>section:first-child nav+div.grid>div:last-child:not(:has(*)){display:none}\nmain article:not(.sky-card){border-radius:18px}\nmain form:not([role=search]){scroll-margin-top:150px}\nmain [id]{scroll-margin-top:148px}\nmain form :is(input,textarea,select){max-width:100%}\nmain form input:not([type=checkbox],[type=radio]),main form textarea,main form select{border-radius:12px}\nfooter nav[aria-label=\"Social media\"] a:hover{color:#ffba50}\n.sky-sheet{width:min(640px,calc(100vw - 28px));max-width:100%;height:min(860px,92dvh);max-height:96dvh;position:fixed;inset:0;margin:auto;border:0;border-radius:22px;padding:0;background:#fff;overflow:hidden;color:var(--sky-ink)}\n.sky-sheet[open]{display:flex;flex-direction:column}\n.sky-sheet::backdrop{background:#021522bb;backdrop-filter:blur(5px)}\nhtml:has(dialog.sky-sheet[open]){overflow:hidden}\n.sky-top{background:var(--sky-ink);color:white;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:19px 24px;flex-shrink:0}\n.sky-top small{display:block;text-transform:uppercase;color:#ffcb7a;letter-spacing:.12em;font-size:11px;font-weight:700;margin-bottom:5px}\n.sky-top h2{font-size:22px;font-weight:700;line-height:1.16;letter-spacing:-.03em}\n.sky-close{width:40px;height:40px;flex:none;color:white;font-size:26px;border:1px solid #ffffff70;border-radius:50%;background:transparent}\n.sky-sheet iframe{width:100%;flex:1;min-height:0;border:0;background:white}\n.sky-alt{padding:10px 20px;font-size:13px;text-align:center;text-decoration:underline;color:var(--sky-teal)}\nhtml[data-sky-embed] :is(header,footer,body>a,main>section:first-child,main>section:nth-child(3),main aside,main form>fieldset:first-child){display:none!important}\nhtml[data-sky-embed] main section:has(form){display:block;padding:0!important;margin:0}\nhtml[data-sky-embed] main section:has(form)>div{padding:20px!important;border:none}\nhtml[data-sky-embed] main form>*+*{margin-top:15px}\nhtml[data-sky-embed] main form fieldset:nth-child(2){margin-top:0}\nhtml[data-sky-embed] main form label{font-size:11px}\nhtml[data-sky-embed] main form button{min-height:44px}\nhtml[data-sky-embed] main form :is(input,textarea){font-size:16px}\n.sky-purpose{background:#e6f3ef;color:#12483e;font-weight:600;padding:12px 16px;border-radius:12px;margin:0 0 20px;line-height:1.5}\n@media(max-width:767px){\n .sky-strip{font-size:11px;gap:6px;padding:7px 5px}\n header.fixed .brand-logo{width:clamp(116px,39vw,155px)}\n header.fixed a[href=\"/donate\"]{padding-inline:12px;min-height:38px}\n main:has(>#impact)>section:first-child .page-shell{min-height:clamp(610px,94svh,780px);padding:156px 20px 52px}\n main:has(>#impact) h1{font-size:clamp(39px,10vw,64px);line-height:1.08}\n main:has(>#impact)>section:first-child .mt-8.flex{gap:8px}\n main:has(>#impact)>section:first-child .border-l-2{font-size:10px}\n main:not(:has(>#impact))>section:first-child:has(h1){padding-top:140px}\n main:not(:has(>#impact))>section:first-child h1{font-size:clamp(35px,9vw,49px)}\n .sky-sheet{width:100%;height:96dvh;top:auto;border-radius:20px 20px 0 0}\n .sky-top{padding:14px 18px}\n .sky-top h2{font-size:19px}\n main form :is(input,select,textarea){font-size:16px}\n}\n@media(prefers-color-scheme:dark){.sky-card strong{color:#092436}}\n";
  style.textContent += `
header.fixed:has(.sky-strip){padding-block:0!important}
header.fixed:has(.sky-strip)>.page-shell{min-height:78px}
main:has(>#impact) h1{letter-spacing:-.045em;font-weight:700;word-spacing:.035em}
main:has(>#impact) h1 span:nth-child(2):before{content:none}
main:has(>#impact) h1 span:nth-child(2){margin-left:.21em}
main:has(#active-campaigns) section:first-child nav+div.grid>div:last-child{display:block!important;min-height:390px;background:linear-gradient(10deg,#08233538,transparent),url('/images/campaign-learning.png') center/cover;border-radius:32px 32px 96px 32px}
.sky-card .sky-give{margin-bottom:24px}
.sky-card p.text-lg{font-weight:700}
.sky-card h3{text-wrap:pretty}
.sky-card a.sky-detail{margin-top:12px}
.sky-card .sky-cover{background-size:cover!important}
.sky-card>a.sky-give{margin-top:auto}
html[data-sky-embed] main>section:has(form){padding:0!important}
html[data-sky-embed] body{background:white}
html[data-sky-embed] main{padding:0!important}
html[data-sky-embed] .sky-purpose{font-size:14px}
html[data-sky-embed] main fieldset:nth-child(2) legend{font-size:13px}
@media(max-width:767px){
  header.fixed:has(.sky-strip)>.page-shell{min-height:65px}
  main:has(#active-campaigns) section:first-child nav+div.grid>div:last-child{min-height:210px}
  .sky-card>a.sky-give{width:calc(100% - 36px);margin-inline:18px}
}
`;
  document.head.append(style);

  const causes = {
    'classrooms-without-limits': ['Classrooms Without Limits','campaign-learning'],
    'mobile-health-near-home': ['Healthcare, Closer to Home','hero-community'],
    'community-kitchens-of-care': ['Community Kitchens of Care','campaign-farming'],
    'water-for-resilient-villages': ['Water for Resilient Villages','campaign-water'],
    'green-livelihoods-for-women': ['Green Livelihoods for Women','campaign-farming']
  };
  const programmes = {learning:'classrooms-without-limits',health:'mobile-health-near-home',livelihoods:'green-livelihoods-for-women',climate:'water-for-resilient-villages'};
  const url = new URL(location.href);
  const embedded = window.self !== window.top && url.searchParams.get('panel') === '1' && url.pathname === '/donate';
  if (embedded) {
    style.textContent = style.textContent.replaceAll('html[data-sky-embed]', 'html');
  }

  function create(tag, name, text) {
    const el = document.createElement(tag);
    el.className = name;
    if (text) el.textContent = text;
    return el;
  }
  function give(key, label = 'Donate now') {
    const a = create('a','sky-give',label);
    a.href = key ? '/donate?cause=' + key : '/donate';
    if (key) a.setAttribute('aria-label', label + ' — ' + causes[key][0]);
    return a;
  }
  function openSheet(destination) {
    if (document.querySelector('.sky-sheet[open]')) return;
    const key = destination.searchParams.get('cause');
    const dialog = create('dialog','sky-sheet');
    dialog.setAttribute('aria-labelledby','sky-donation-title');
    const head = create('div','sky-top');
    const title = create('div','');
    const name = causes[key]?.[0] || 'Skymeredian Foundation';
    const heading = create('h2','',name);
    heading.id = 'sky-donation-title';
    title.append(create('small','','One-time donation · INR'),heading);
    const close = create('button','sky-close','×');
    close.type = 'button';
    close.setAttribute('aria-label','Close donation form');
    close.onclick = () => dialog.close();
    head.append(title,close);
    const frame = create('iframe','');
    frame.title = 'Donate to ' + name;
    frame.allow = 'payment';
    const alternate = create('a','sky-alt','Open the full donation page ↗');
    alternate.href = destination.href;
    destination.searchParams.set('panel','1');
    destination.searchParams.set('view','compact');
    frame.src = destination.href;
    frame.addEventListener('load', () => {
      try {
        const current = frame.contentWindow.location;
        if (current.origin === location.origin && current.pathname === '/donate') {
          const inner = frame.contentDocument;
          const compact = inner.createElement('style');
          compact.textContent = 'header,footer,main>section:first-child,main aside,main section:nth-child(3),main form>fieldset:first-child{display:none!important}main section:has(form){padding:0!important;display:block}main section:has(form)>div{padding:20px!important}';
          inner.head.append(compact);
        }
        if (current.origin === location.origin && current.pathname !== '/donate' && current.pathname !== 'blank') {
          if (current.pathname.startsWith('/payment') || current.pathname.startsWith('/donat')) location.assign(current.href);
        }
      } catch { /* Provider-hosted content stays in the payment frame. */ }
    });
    dialog.append(head,frame,alternate);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    document.body.append(dialog);
    dialog.showModal();
  }

  function prepareForm(main) {
    const form = main.querySelector('form');
    const key = new URL(location.href).searchParams.get('cause');
    const cause = Object.hasOwn(causes,key) ? causes[key][0] : '';
    if (!form || !cause || form.dataset.skyCause === key) return;
    form.dataset.skyCause = key;
    const note = form.querySelector('textarea[name="message"]');
    const prefix = '[Cause: ' + cause + ']';
    if (note) {
      note.maxLength = 499 - prefix.length;
      form.addEventListener('formdata', event => {
        const message = String(event.formData.get('message') || '').trim();
        event.formData.set('message', prefix + (message ? ' ' + message : ''));
      });
    }
    form.before(create('div','sky-purpose','Supporting '+cause+' · Your chosen cause will be included in the donation record.'));
    const panel = main.querySelector('#scan-to-donate');
    if (panel) {
      panel.replaceChildren(create('h2','','Supporting '+cause),create('p','mt-4','Use the donation form to include this cause with your gift.'));
      const general = create('a','mt-6 inline-block underline','General donations by QR code');
      general.href = '/donate#scan-to-donate';
      panel.append(general);
    }
  }
  function enhance() {
    const main = document.querySelector('main');
    if (!main) return;
    const route = location.pathname;
    if (route === '/donate') prepareForm(main);
    if (embedded) return;
    const header = document.querySelector('header.fixed');
    if (header && !header.querySelector('.sky-strip')) {
      const strip = create('div','sky-strip','One-time gifts from ₹100');
      const link = create('a','','Explore campaigns →');
      link.href = '/campaigns';
      strip.append(link);
      header.prepend(strip);
    }
    if (route === '/') {
      const hero = main.querySelector('section:first-child');
      const eyebrow = hero?.querySelector('.border-l-2');
      if (eyebrow && !eyebrow.dataset.brand) {
        eyebrow.dataset.brand = 'true';
        eyebrow.textContent = 'Skymeredian Foundation';
        const primary = hero.querySelector('a[href="/donate"]');
        if (primary) {
          primary.classList.add('sky-give');
          primary.textContent = 'Donate now';
        }
        const intro = hero.querySelector('h1 + p');
        if (intro) intro.textContent = 'Help communities bring clean water closer to home, keep children learning and build lasting livelihoods.';
      }
      for (const a of main.querySelectorAll('a[href^="/programs#"]')) {
        const key = programmes[a.hash.slice(1)];
        if (!key || a.closest('.sky-program')) continue;
        const wrap = create('div','sky-program');
        a.before(wrap);
        wrap.append(a,give(key));
      }
    }
    for (const card of main.querySelectorAll('article:not(.sky-card)')) {
      const link = card.querySelector('a[href^="/campaigns/"]');
      if (!link) continue;
      const key = link.pathname.split('/').pop();
      if (!Object.hasOwn(causes,key)) continue;
      card.classList.add('sky-card');
      if (!card.querySelector('img')) {
        const cover = card.firstElementChild;
        if (cover?.classList.contains('min-h-52')) {
          cover.classList.add('sky-cover');
          cover.style.backgroundImage = 'linear-gradient(0deg,rgba(3,25,38,.55),transparent 65%),url("/images/'+causes[key][1]+'.png")';
        }
      }
      const detail = [...card.querySelectorAll('a')].find(a=>a.textContent.trim().startsWith('View campaign'));
      if (detail) detail.classList.add('sky-detail');
      card.append(give(key));
    }
    if (route.startsWith('/campaigns/')) {
      const key = route.split('/').pop();
      const aside = main.querySelector('aside');
      if (aside && Object.hasOwn(causes,key) && !aside.querySelector('.sky-give')) {
        const generic = aside.querySelector('#general-gift');
        const donate = give(key,'Donate to this campaign');
        donate.style.cssText='width:100%;margin-top:20px;justify-content:space-between';
        donate.id = 'general-gift';
        if (generic) generic.replaceWith(donate);
        else aside.prepend(donate);
        const hint = aside.querySelector('a[href^="mailto:"] + p');
        if (hint) hint.textContent = 'Your donation record will include the campaign name.';
      }
    }
  }
  if (!embedded) document.addEventListener('click',event=>{
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest('a[href]');
    if (!a || a.origin !== location.origin || a.pathname !== '/donate' || a.hash || a.target === '_blank' || location.pathname === '/donate') return;
    if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
    event.preventDefault();
    event.stopPropagation();
    openSheet(new URL(a.href));
  },true);
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(()=>{queued=false;enhance()});
  }
  new MutationObserver(records=>{
    if (records.some(record=>Array.from(record.addedNodes).some(node=>node.nodeType===1))) schedule();
  }).observe(document.documentElement,{childList:true,subtree:true});
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load',schedule,{once:true});
})();
