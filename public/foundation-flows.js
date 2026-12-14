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
    document.querySelectorAll('dialog.sky-sheet:not([open])').forEach(node=>node.remove());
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
    const dismiss = () => { if(dialog.open) dialog.close(); dialog.remove(); };
    close.onclick = dismiss;
    dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss()});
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

;(() => {
  if (document.getElementById('sky-public-layout')) return;
  const style = document.createElement('style');
  style.id = 'sky-public-layout';
  style.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap');
body,body :is(h1,h2,h3,h4,h5,p,a,button,input,select,textarea,legend,label,.font-display,.font-sans,.sky-purpose){font-family:Onest,Arial,sans-serif!important}
body{font-weight:400;-webkit-font-smoothing:antialiased}
body header nav :is(button,a),body .sky-strip{font-weight:500}
body main :is(h1,h2,h3){text-wrap:balance;letter-spacing:-.032em;line-height:1.08}
body main h2{font-weight:500}
body main section .page-shell h2,body main section .max-w-7xl h2.text-balance{font-size:clamp(34px,3.8vw,56px);font-weight:500;letter-spacing:-.035em}
body main article :is(h2,h3),body main .sky-card :is(h2,h3){font-size:clamp(22px,2vw,30px)!important;font-weight:600;line-height:1.15}
body main:not(:has(>#impact))>section:first-child h1{font-weight:600;font-size:clamp(38px,4.35vw,70px);line-height:1.07;letter-spacing:-.045em}
body main:not(:has(>#impact))>section:first-child h1+p{font-size:18px;line-height:1.55;max-width:54ch}
body main .section-space{padding-block:clamp(48px,5.4vw,84px)}
body main:has(>#impact)>section:first-child h1{font-size:clamp(54px,7vw,111px);font-weight:700;letter-spacing:-.052em;line-height:1.02}
body main:has(>#impact)>section:first-child p{font-size:clamp(17px,1.5vw,22px);line-height:1.5;max-width:700px}
body main:has(>#impact)>section:first-child .page-shell{min-height:clamp(630px,95svh,870px);padding-block:182px 72px}
body main:has(>#impact)>section:first-child .border-l-2{font-size:16px;text-transform:none;font-weight:500;letter-spacing:0}
body main:has(>#impact)>section:nth-child(3) .page-shell>div:last-child>div:nth-child(4),
body main:has(>#impact)>section:nth-child(4) .page-shell>p,
body main:has(>#impact)>section:nth-child(6) .max-w-4xl p:not(:first-child),
body main:has(>#impact)>section:nth-child(13).border-t,
body main:has(>#impact)>section:nth-child(8) p:has(svg),
body main:has(>#impact)>section:nth-child(7) a>span:last-child:has(svg){display:none}
body main:has(>#impact)>section:nth-child(6) .max-w-4xl{margin:auto;text-align:center}
body main:has(>#impact)>section:nth-child(7){padding-block:48px}
body main:has(>#impact)>section:nth-child(7) .page-shell>div:last-child{isolation:isolate;touch-action:pan-y}
body main:has(>#impact)>section:nth-child(7) canvas{touch-action:pan-y!important}
.sky-earth{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;z-index:2;background:#071b2e radial-gradient(ellipse,#17456855,transparent 68%)}
.sky-earth[hidden]{display:none}
.sky-earth svg{width:100%;height:100%;max-height:530px;overflow:visible}
.sky-earth .land{background:#0b3655 url('/textures/earth-day.jpg') 70% 41% / 225% auto;border-radius:50%;width:min(90%,460px);aspect-ratio:1;position:absolute;box-shadow:inset -30px -35px 70px #02152d,inset 10px 0 18px #9acbff77,0 0 22px #559fff33}
.sky-earth .land canvas{width:100%;height:100%;border-radius:50%}
.sky-earth svg{position:relative}
.sky-earth .sphere{position:relative;width:min(100%,630px);aspect-ratio:640/520;display:grid;place-items:center}
.sky-earth .sphere .land{width:72%}
.sky-giving{background:#f2f7f5;color:#092436;padding-block:clamp(50px,6vw,92px);scroll-margin-top:115px}
.sky-giving .give-inner{display:grid;grid-template-columns:minmax(0,0.88fr) minmax(0,1.12fr);gap:clamp(32px,6vw,90px);align-items:start;max-width:1270px;width:90%;margin:auto}
.sky-giving .give-info{padding-top:20px}
.sky-giving h2{font-size:clamp(38px,4.5vw,66px);font-weight:500;line-height:1.03;margin:16px 0}
.sky-giving .give-info>p{font-size:18px;line-height:1.5;max-width:44ch}
.sky-giving .give-info small{font-size:13px;font-weight:700;text-transform:uppercase;color:#075e58;letter-spacing:.15em}
.sky-qr{border-top:1px solid #bcd4ce;padding-top:28px;margin-top:32px;display:flex;gap:24px;align-items:center}
.sky-qr img{width:185px;height:185px;border-radius:12px;image-rendering:pixelated}
.sky-qr h3{font-size:25px;font-weight:600}
.sky-qr p{font-size:15px;line-height:1.5;margin:10px 0}
.sky-qr a,.give-out{color:#075e58;font-weight:600;text-decoration:underline;text-underline-offset:4px}
.sky-giving .give-form{padding:10px;border-radius:22px;background:white;min-width:0;box-shadow:0 10px 40px #0e35310b}
.sky-giving iframe{width:100%;display:block;height:950px;border:none;border-radius:16px;background:white}
.give-out{display:block;text-align:center;margin:8px 0 14px;font-size:14px}
body .sky-card{border-radius:16px!important}
body .sky-card p,body main article p{line-height:1.55}
body .sky-program{gap:0}
body .sky-program .sky-give{margin-bottom:24px}
body main:has(>#impact)>section:nth-child(9):has(.sky-giving){padding:0!important;background:transparent}
body main:has(>#impact)>section:nth-child(9):has(.sky-giving)>:not(.sky-giving){display:none!important}
body main :is(input,button,a){scroll-margin-top:140px}
@media(min-width:1024px){body main .page-shell,body header .page-shell,body footer .page-shell{width:89%;max-width:1420px;margin-inline:auto;padding-inline:0}}
@media(max-width:900px){.sky-giving .give-inner{grid-template-columns:1fr;gap:28px;max-width:620px}.sky-giving .give-info{padding-top:0}.sky-qr{justify-content:center}.sky-giving .give-form{padding:2px}.sky-giving iframe{height:1040px}}
@media(max-width:640px){body main:has(>#impact)>section:first-child h1{font-size:clamp(40px,10.2vw,62px)}body main:has(>#impact)>section:first-child .page-shell{padding:145px 16px 48px;min-height:610px}.sky-qr{flex-direction:column;text-align:center;gap:16px}.sky-giving .give-info{text-align:center}.sky-earth .sphere{width:100%}body main:has(>#impact)>section:nth-child(7) .page-shell>div:last-child{height:auto;min-height:280px;aspect-ratio:640/520}body main:has(>#impact)>section:nth-child(7){padding-block:42px}body main:has(>#impact)>section:nth-child(7) .page-shell>div:last-child>div:first-child{max-height:340px}}
@media(prefers-reduced-motion:no-preference){html:not(.lenis){scroll-behavior:smooth}}
@media(prefers-reduced-motion:reduce){html,body{scroll-behavior:auto!important}}

`;
  document.head.append(style);
  const locations = [
    ['Delhi',28.61,77.21], ['Lucknow',26.85,80.95],
    ['Patna',25.59,85.14], ['Jaipur',26.91,75.79],
    ['Mumbai',19.08,72.88], ['Kolkata',22.57,88.36],
    ['Hyderabad',17.39,78.49], ['Bengaluru',12.97,77.59],
    ['Chennai',13.08,80.27]
  ];
  function earth(canvas) {
    // Orthographic Earth with unrestricted longitude, including on devices without WebGL.
    const root=canvas.closest('.sky-earth'), image=new Image();
    const svg=root.querySelector('svg');
    const pins=svg.querySelectorAll('g');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    image.onload=()=>{
      if(!root.isConnected)return;
      const ctx=canvas.getContext('2d'), map=document.createElement('canvas');
      map.width=2048;map.height=1024;
      const src=map.getContext('2d');
      if(!ctx || !src)return;
      src.drawImage(image,0,0,2048,1024);
      const tex=src.getImageData(0,0,2048,1024).data;
      const n=canvas.width=canvas.height=480, frame=ctx.createImageData(n,n);
      const rad=Math.PI/180, st=Math.sin(17*rad), ct=Math.cos(17*rad);
      const lut=new Int32Array(n*n), light=new Float32Array(n*n), edge=new Float32Array(n*n);
      for(let i=0;i<n*n;i++){
        const x=2*(i%n+.5)/n-1,y=1-2*(Math.floor(i/n)+.5)/n,z2=1-x*x-y*y;
        if(z2<=0)continue;
        const z=Math.sqrt(z2),u=Math.atan2(x,z*ct-y*st),v=Math.asin(y*ct+z*st);
        lut[i]=(Math.floor((.5-v/Math.PI)*1024)<<11)+Math.floor((.5+u/(2*Math.PI))*2048)%2048;
        light[i]=.22+.84*z+.31*y-.31*x;
        edge[i]=Math.pow(1-z,3);
        frame.data[4*i+3]=255;
      }
      let angle=0,last=0,drag=null,visible=false,raf=0,paused=reduced.matches,hold=0;
      const controls=root.querySelectorAll('button');
      function draw(){
        const off=Math.round((76+angle)*2048/360),data=frame.data;
        for(let i=0;i<lut.length;i++){
          const val=lut[i];if(!val)continue;
          const k=((val&~2047)+((val+off)&2047))*4, j=i*4, l=light[i], e=edge[i];
          data[j]=tex[k]*l+80*e;data[j+1]=tex[k+1]*l+145*e;data[j+2]=tex[k+2]*l+215*e;
        }
        ctx.putImageData(frame,0,0);
        const center=(76+angle)*rad;
        const spots=locations.map(([,lat,lon])=>{
          const p=lat*rad,a=lon*rad-center,c=Math.cos(p),d=c*Math.cos(a);
          return [320+230*c*Math.sin(a),260-230*(Math.sin(p)*ct-d*st),Math.sin(p)*st+d*ct];
        });
        const offsets=[[-36,-13],[41,-24],[38,-10],[-45,7],[-46,3],[42,8],[55,4],[-52,11],[40,26]];
        spots.forEach(([x,y,z],i)=>{
          const pin=pins[i],label=pin.querySelector('text');
          const [dx,dy]=offsets[i];
          pin.style.display=z>0?'':'none';
          if(z<=0)return;
          pin.setAttribute('transform','translate('+x+' '+y+')');
          const edgeDistance=Math.hypot(Math.abs(x+dx-320)+locations[i][0].length*4.5,Math.abs(y+dy-260)+10);
          label.style.opacity=Math.max(0,Math.min(1,(229-edgeDistance)/16));
          label.setAttribute('x',dx);label.setAttribute('y',dy+5);
        });
      }
      function step(t){
        raf=0;
        if(!root.isConnected){observer.disconnect();return}
        if(!visible||paused||drag)return;
        if(t-last>=40){
          if(t>=hold){angle=(angle+Math.min(80,t-last)*.011)%360;draw()}
          last=t;
        }
        raf=requestAnimationFrame(step);
      }
      function play(){if(!raf&&visible&&!paused&&!drag)raf=requestAnimationFrame(step)}
      const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()});
      observer.observe(root);
      const sphere=root.querySelector('.sphere');
      sphere.style.cssText='pointer-events:auto;touch-action:pan-y;cursor:grab;user-select:none';
      sphere.onpointerdown=e=>{drag={x:e.clientX,a:angle};sphere.setPointerCapture(e.pointerId);sphere.style.cursor='grabbing'};
      sphere.onpointermove=e=>{if(drag){angle=(drag.a-(e.clientX-drag.x)*360/sphere.clientWidth)%360;draw()}};
      sphere.onlostpointercapture=()=>{drag=null;sphere.style.cursor='grab';hold=performance.now()+900;play()};
      sphere.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();angle=(angle+(e.key==='ArrowLeft'?10:-10))%360;hold=performance.now()+1100;draw()}};
      const update=()=>{controls[0].textContent=paused?'Rotate':'Pause';play()};
      controls[0].onclick=()=>{paused=!paused;update()};
      controls[1].onclick=()=>{angle=0;hold=performance.now()+6000;draw()};
      draw();update();
    };
    image.src='/textures/earth-day.jpg';
  }
  function mapFallback(section){
    const host=section?.querySelector('.page-shell>div:last-child');
    if(!host||host.querySelector('.sky-earth'))return;
    const root=document.createElement('div');
    root.className='sky-earth';
    root.style.background='#071b2e radial-gradient(ellipse,#17456855,transparent 68%)';
    const pins=locations.map(([name])=>'<g><circle r="4" fill="#ffbf55" stroke="#071d34" stroke-width="1.5"/><text text-anchor="middle" font-size="16" font-weight="600" fill="white" stroke="#061c31" stroke-width="4" stroke-linejoin="round" paint-order="stroke">'+name+'</text></g>').join('');
    root.innerHTML='<div class="sphere" tabindex="0" role="group" aria-label="Drag or use arrow keys to rotate the Earth. '+locations.map(l=>l[0]).join(', ')+'"><div class="land"><canvas></canvas></div><svg viewBox="0 0 640 520" aria-hidden="true">'+pins+'</svg></div><div style="position:absolute;bottom:0;right:0;display:flex;gap:8px;pointer-events:auto"><button type="button">Pause</button><button type="button">Show India</button></div>';
    for(const b of root.querySelectorAll('button'))b.style.cssText='padding:6px 12px;background:#092239;color:white;border:1px solid #ffffff55;border-radius:24px;font-size:13px';
undefined
    earth(root.querySelector('canvas'));
  }
  function inlineGift(section) {
    if(!section || section.querySelector('.sky-giving')) return;
    const area = document.createElement('div');
    area.id='give';
    area.className='sky-giving';
    area.innerHTML='<div class="give-inner"><div class="give-info"><small>Support our work</small><h2>Make a donation</h2><p>Give once in Indian rupees. Use the form for a payment acknowledgement, or scan the QR code to pay on Razorpay.</p><div class="sky-qr"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXIAAAFyAQAAAADAX2ykAAACUklEQVR42u2bPYrsMBCEv34STCjDHEi+2fKOtDewjzIHGJDDAZvaQJJnNthgkwUNrcAGuaIq+qdasonfrPUfv1uOd7zjHe94xzv+J7y1FYEtYvO5N2/92+x8jovPkqQCrNNhsJlpIQgIkiQ5n0PiY3tvE+RPMACBsKzDxAYGYXc+3wUfZGYR/Z+CWlZ2fkaP3+dKBQEY6YjO55vgk6QFIN/MbOYw8u1S9yTtzufQ+NXMzKaWn2G71IbKZo7aPjufA+fnb0PKw9oj7bXTcj7HxVPNTy4tdLWkMxen7plOk6TF+RxR3+Z1015rrVSa9a3CZ0nVIru+A+ubS1DXt6vaNJfH79D61g45SfXRArZlai2nyK7vkP2Vke5onWNVVKuFXet0781Vb6edz2HjtwVsNbxLaj3XS6b2+jty/BL2NoQu191yOWIdQpMEq4Vdzue4+gKHNa+bdmC7yvLSv9WTBudzXP9bHW4Jek4qtaTWeGlx/zt6/Ka7QXqY4IgiFSyXdr5guVxp4ex8Dqlv/ryIde5TZzC0WpCR7t9GmM7nsHj70MOgTzrsowC55uyHny8MXX+f93PyWXCfk+hzSOn1d8z83JJvElbPB1PB8u1Sm2hbJ+dzdP8LQJ1axbaTHgbbdcfvX42OP/OzzYTTFdHscNbD78eOjd/OG85bv6uxTkGsZgZbdD7H9r/PlQpGKrJ8izt5Abz+vpG+HFFwxF5/m7buf9/AHwW1WWTh5RKHn/8Or2/vn/v5fgnq82e9/KTi+o6GN/+/2/GOd7zjHe/4P8d/AUewt3njF9unAAAAAElFTkSuQmCC" alt="Skymeredian Foundation Razorpay.me QR code" width="185" height="185"><div><h3>Scan to donate</h3><p>Open your phone camera and enter the amount on Razorpay.</p><a href="https://razorpay.me/@skymeredianfoundation" target="_blank" rel="noopener noreferrer">Open Razorpay.me ↗</a></div></div><p style="margin-top:22px;font-size:14px">Domestic donations only. No 80G tax benefit. Keep your payment ID for QR donations.</p></div><div class="give-form"><a href="/donate#scan-to-donate" class="give-out">Open the full donation page →</a></div></div>';
    const frame=document.createElement('iframe');
    frame.title='Skymeredian Foundation donation form';
    frame.allow='payment';
    frame.loading='lazy';
    frame.src='/donate?panel=1&view=compact&source=home';
    frame.addEventListener('load',()=>{
      try {
        const doc=frame.contentDocument;
        if (!doc || doc.location.origin!==location.origin) return;
        if (doc.location.pathname!=='/donate') {
          if (/^\/(payment|donat)/.test(doc.location.pathname)) window.location.assign(doc.location.href);
          return;
        }
        const css=doc.createElement('style');
        css.textContent='header,footer,main>section:first-child,main aside,main section:nth-child(3),main form>fieldset:first-child{display:none!important}main section:has(form){padding:0!important;display:block}main section:has(form)>div{padding:20px!important}body,html{background:white!important}';
        doc.head.append(css);
        const main=doc.querySelector('main');
        if(!main) return;
        const fit=()=>{const height=Math.ceil(main.getBoundingClientRect().height);if(height>250)frame.style.height=(height+12)+'px'};
        new ResizeObserver(fit).observe(main);
        fit();
      } catch { /* The payment provider handles external pages. */ }
    });
    area.querySelector('.give-form').prepend(frame);
    section.append(area);
    if(location.hash==='#give') requestAnimationFrame(()=>area.scrollIntoView());
  }
  const edits = new Map([
    ['People closest to the problem are closest to the answer.','Led by local communities'],
    ['Every number should lead back to a person.','Our impact'],
    ['Three urgent ideas, ready to move.','Choose a cause'],
    ['A good life is not a single-issue project.','Our programmes'],
    ['Rooted locally. Learning openly.','Where we work'],
    ['Your time can become someone else’s turning point.','Volunteer with us'],
    ['Before you give.','Donation FAQs'],
    ['A good conversation can be the start of meaningful change.','Contact us'],
    ['Choose the change you want to move forward.','Our campaigns'],
    ['Whole-person support. Community-wide change.','Our programmes'],
    ['Come closer to the change.','Events'],
    ['Every number should answer a human question.','Our impact'],
    ['Change has a voice. We are here to listen.','Community stories'],
    ['Hope becomes powerful when it is shared.','About the foundation']
  ]);
  function apply() {
    const main=document.querySelector('main');
    if(!main || /^\/(admin|dashboard|sign-in|sign-up)/.test(location.pathname))return;
    for(const heading of main.querySelectorAll('h1,h2')) {
      const value=edits.get(heading.textContent.trim());
      if(value) heading.textContent=value;
    }
    if(location.pathname!=='/' || !main.querySelector('#impact')) return;
    const map=main.querySelector(':scope>section:nth-child(7)');
    mapFallback(map);
    const intro=map?.querySelector('h2 + p');
    if(intro && intro.textContent.includes('Nine field')) intro.textContent='Explore our work in education, livelihoods, water and community health.';
    inlineGift(main.querySelector(':scope>section:nth-child(9)'));
    const hero=main.querySelector('h1 + p');
    if(hero && hero.textContent.length>90) hero.textContent='Support clean water, education and livelihoods in communities across India.';
  }
  let pending=false;
  function schedule(){
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;apply()});
  }
  new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1 && (n.matches('main,section,canvas') || n.querySelector('main,section,canvas')))))schedule();
  }).observe(document.documentElement,{subtree:true,childList:true});
  if(document.readyState==='complete')schedule();
  else window.addEventListener('load',schedule,{once:true});
})();

;(()=>{
  if(document.getElementById('smf-ledger'))return;
  const style=document.createElement('style');
  style.id='smf-ledger';
  style.textContent='.smf-records{display:flex;flex-wrap:wrap;gap:9px;margin:14px 0 20px}.smf-records a{padding:10px 14px;border:1px solid #bfd5ce;border-radius:10px;color:#104e45;background:#eff8f5;font-weight:600;font-size:14px;line-height:1.4}.smf-records a:hover,.smf-records a:focus-visible{color:white;background:#075e58}';
  document.head.append(style);
  function links(h,items){
    if(!h||h.nextElementSibling?.classList.contains('smf-records'))return;
    const nav=document.createElement('nav');
    nav.className='smf-records';nav.setAttribute('aria-label','Giving records');
    for(const [name,url] of items){
      const a=document.createElement('a');a.textContent=name;a.href=url;nav.append(a);
    }
    h.after(nav);
  }
  const seen=new WeakSet();
  async function totals(s){
    if(seen.has(s))return;
    const cards=[...s.children].slice(0,2);
    if(cards.length!==2||!cards.every(c=>c.querySelector('span')&&c.querySelectorAll(':scope>p').length===2))return;
    seen.add(s);
    try{
      const ids=new Set();
      let paid=0,sum=0,external=0,count;
      for(let page=1;page<=100;page++){
        const res=await fetch('/api/ngo/giving?page='+page,{credentials:'same-origin',cache:'no-store'});
        if(!res.ok)return;
        const {data}=await res.json();
        if(!s.isConnected||location.pathname!=='/dashboard'||!Number.isSafeInteger(data?.total)||!Array.isArray(data.rows))return;
        count??=data.total;
        if(count!==data.total)return;
        for(const r of data.rows){
          const key=r.source+':'+r.id;
          if(!r.id||ids.has(key))return;
          ids.add(key);
          if(r.status!=='paid'||r.currency!=='INR')continue;
          if(!Number.isSafeInteger(r.amountMinor)||r.amountMinor<=0)return;
          paid++;sum+=r.amountMinor;
          if(r.source==='offline')external+=r.amountMinor;
        }
        if(ids.size===count)break;
        if(!data.rows.length)return;
      }
      if(ids.size!==count)return;
      function card(c,label,n,help){
        const [value,caption]=c.querySelectorAll(':scope>p');
        c.querySelector('span').textContent=label;
        value.textContent=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n/100);
        caption.textContent=help;
      }
      card(cards[0],'Total contributions',sum,paid+' confirmed INR '+(paid===1?'donation':'donations'));
      card(cards[1],'Cash, bank & UPI',external,'Included in total contributions');
    }catch{ /* Preserve the server summary on failure. */ }
  }
  function update(){
    const m=document.querySelector('main'),p=location.pathname;
    if(!m || !/^\/(admin|dashboard)(\/|$)/.test(p))return;
    if(document.readyState!=='complete'||/Loading account|Loading your verified account/i.test(document.body.innerText))return;
    if(['/admin','/admin/donations','/admin/reports'].includes(p)){
      links(m.querySelector('h1'),[['Online payments','/admin/manage/online-donations'],['Cash, bank & UPI','/admin/manage/offline-donations'],['Receipt register','/admin/manage/documents'],['Financial reports','/admin/reports']].filter(x=>x[1]!==p));return;
    }
    if(p!=='/dashboard')return;
    const h=[...m.querySelectorAll('h2')].find(el=>/^(Verified Donation History|Website payment attempts)$/i.test(el.textContent.trim()));
    if(h){
      if(h.textContent!=='Website payment attempts')h.textContent='Website payment attempts';
      links(h,[['All donations & receipts →','/dashboard/membership']]);
      for(const row of h.closest('section')?.querySelectorAll('tbody tr')||[]){
        const c=row.cells;
        if(c.length===6&&/failed|cancelled/i.test(c[4].textContent)&&c[5].textContent.trim()==='Receipt pending')c[5].textContent='No receipt';
      }
    }
    const section=[...m.querySelectorAll('section')].find(e=>e.querySelector('span')?.textContent.trim().toLowerCase()==='inr contributions');
    if(section)totals(section);
  }
  let job=0;
  function queue(){if(!job)job=requestAnimationFrame(()=>{job=0;update()})}
  new MutationObserver(list=>{if(list.some(r=>r.type==='characterData'||r.addedNodes.length))queue()}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  window.addEventListener('pageshow',queue);
  window.addEventListener('popstate',queue);
  window.addEventListener('load',()=>{queue();setTimeout(queue,750)},{once:true});
  if(document.readyState==='complete')queue();
})();
