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
