const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const D = __dirname;
const OUT = process.argv[2];
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cinzel:wght@500;600&family=Montserrat:wght@400;500&display=block');
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#000;overflow:hidden;position:relative;color:#fff}
.bg{position:absolute;inset:0;background-size:1080px auto;background-repeat:no-repeat}
.top{position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(#000 0%,rgba(0,0,0,.88) 45%,rgba(0,0,0,0) 100%)}
.bot{position:absolute;left:0;right:0;bottom:0;height:520px;background:linear-gradient(rgba(0,0,0,0) 0%,rgba(0,0,0,.85) 40%,#000 100%)}
.gold{background:linear-gradient(180deg,#f6e3a1 0%,#d9b25f 45%,#b8873a 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.brand{position:absolute;top:64px;left:0;right:0;text-align:center;font:600 26px Cinzel;letter-spacing:.32em;color:#d9b25f}
.brand:before,.brand:after{content:"";display:inline-block;width:120px;height:1px;background:#b8873a;vertical-align:middle;margin:0 26px}
.kick{font:500 24px Montserrat;letter-spacing:.35em;color:#e9d4a0;text-transform:uppercase}
.h{font:500 118px/1.0 'Cormorant Garamond';letter-spacing:-.01em}
.h2{font:500 76px/1.05 'Cormorant Garamond'}
.sub{font:italic 500 40px 'Cormorant Garamond';color:#f1e6cc}
.center{position:absolute;left:0;right:0;text-align:center}
.list{position:absolute;left:90px;right:90px;bottom:44px}
.row{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(217,178,95,.45);padding:13px 0}
.row:last-child{border-bottom:1px solid rgba(217,178,95,.45)}
.ib{font:500 17px Montserrat;letter-spacing:.25em;color:#d9b25f;text-transform:uppercase;display:block;margin-bottom:4px}
.nm{font:600 40px 'Cormorant Garamond';color:#fff}
.ds{font:italic 500 28px 'Cormorant Garamond';color:#e9d4a0;text-align:right;max-width:330px}
.swipe{font:500 22px Montserrat;letter-spacing:.3em;color:#e9d4a0;text-transform:uppercase}
.pill{display:inline-block;border:1.5px solid #d9b25f;padding:22px 54px;font:500 30px Montserrat;letter-spacing:.2em;color:#fff;text-transform:uppercase;background:rgba(0,0,0,.55)}
.grid{position:absolute;left:70px;right:70px;top:330px;display:grid;grid-template-columns:1fr 1fr;column-gap:60px}
.col h3{font:500 22px Montserrat;letter-spacing:.35em;color:#d9b25f;margin-bottom:18px;text-transform:uppercase}
.it{border-top:1px solid rgba(217,178,95,.35);padding:8px 0}
.it .ib{font-size:14px;margin-bottom:2px}
.it .nm{font-size:29px;line-height:1.1}
`;

const bg = (f, y, extra = '') => `<div class="bg" style="background-image:url(${img(f)});background-position:0 -${y}px;${extra}"></div>`;
const brand = `<div class="brand">THE SCENT TRAIL</div>`;
const row = (n, d) => `<div class="row"><div><span class="ib">Inspired by</span><span class="nm">${n}</span></div><div class="ds">${d}</div></div>`;

const slides = {
  '01-cover': `${bg('r1p.jpg', 270)}<div class="top" style="height:640px"></div>${brand}
    <div class="center" style="top:135px"><div class="kick">10ml roll-on fragrance oils</div>
    <div class="h gold" style="margin-top:20px;font-size:104px">The Holiday<br>Gift Guide</div>
    <div class="sub" style="margin-top:18px">Gifts that leave a trail.</div></div>
    <div class="center swipe" style="bottom:56px">Swipe to shop &nbsp;→</div>`,
  '02-for-her': `${bg('r2p.jpg', 460)}<div class="top" style="height:430px"></div><div class="bot" style="height:480px"></div>${brand}
    <div class="center" style="top:140px"><div class="kick">For her</div><div class="h2 gold" style="margin-top:14px">Sweet. Soft. Unforgettable.</div></div>
    <div class="list">${row('Lattafa Yara Pink', 'soft, candy-like &amp; creamy')}${row('Burberry Her', 'fruity, adventurous &amp; youthful')}${row('Carolina Herrera Good Girl', 'sweet, spicy &amp; sexy')}</div>`,
  '03-for-him': `${bg('r3.jpg', 330)}<div class="top" style="height:430px"></div><div class="bot" style="height:480px"></div>${brand}
    <div class="center" style="top:140px"><div class="kick">For him</div><div class="h2 gold" style="margin-top:14px">Fresh. Spicy. Magnetic.</div></div>
    <div class="list">${row('Dior Sauvage', 'pepper, lavender &amp; patchouli')}${row('Rabanne 1 Million', 'mint, cinnamon &amp; mandarin')}${row('Versace Dylan Blue', 'versatile, light &amp; fresh')}</div>`,
  '04-his-and-hers': `${bg('r4.jpg', 400, 'filter:blur(18px) brightness(.5);transform:scale(1.1)')}<div class="bg" style="background-image:url(${img('r4.jpg')});background-size:900px auto;background-position:90px -250px;-webkit-mask-image:linear-gradient(90deg,transparent 60px,#000 140px,#000 940px,transparent 1020px)"></div><div class="top" style="height:400px"></div><div class="bot" style="height:520px"></div>${brand}
    <div class="center" style="top:140px"><div class="kick">For the two of you</div><div class="h2 gold" style="margin-top:14px">His &amp; Hers</div></div>
    <div style="position:absolute;bottom:120px;left:0;width:1080px;display:flex">
      <div style="width:50%;text-align:center"><span class="ib">Inspired by</span><span class="nm">Carolina Herrera<br>Good Girl</span><div class="ds" style="text-align:center;max-width:none;margin-top:6px">sweet, spicy &amp; sexy, for her</div></div>
      <div style="width:50%;text-align:center"><span class="ib">Inspired by</span><span class="nm">Dior Sauvage</span><div class="ds" style="text-align:center;max-width:none;margin-top:6px">spicy &amp; fresh, for him</div></div></div>
    <div class="center sub" style="bottom:46px;font-size:34px">One warm. One fresh. Perfect together.</div>`,
  '05-full-collection': `${bg('r1p.jpg', 330, 'filter:blur(14px) brightness(.35);transform:scale(1.08)')}${brand}
    <div class="center" style="top:150px"><div class="kick">Can't decide?</div><div class="h2 gold" style="margin-top:14px">Shop all 19</div></div>
    <div class="grid">
      <div class="col"><h3>For her</h3>${['Lattafa Yara Pink','Burberry Her','Kayali Vanilla 28','Carolina Herrera Good Girl','Jimmy Choo I Want Choo','Valentino Donna Born in Roma','Baccarat Rouge 540','Bond No. 9 Greenwich Village'].map(n=>`<div class="it"><span class="ib">Inspired by</span><span class="nm">${n}</span></div>`).join('')}</div>
      <div class="col"><h3>For him</h3>${['YSL MYSLF','Versace Dylan Blue','Rabanne 1 Million','Versace Eros','CH Bad Boy Cobalt Elixir','Dior Sauvage','Dior Sauvage Elixir','Bleu de Chanel','Creed Aventus','JPG Le Male Elixir','Valentino Uomo Born in Roma'].map(n=>`<div class="it"><span class="ib">Inspired by</span><span class="nm">${n}</span></div>`).join('')}</div>
    </div>`,
  '06-order': `${bg('r1p.jpg', 400, 'filter:brightness(.55)')}<div class="top" style="height:760px"></div><div class="bot" style="height:330px"></div>${brand}
    <div class="center" style="top:180px"><div class="kick">The perfect gift</div>
    <div class="h2 gold" style="margin-top:20px">Give a<br>signature scent.</div>
    <div class="sub" style="margin-top:24px">Order early for Christmas.</div></div>
    <div class="center" style="bottom:200px"><div class="pill">DM “GIFT” to order</div></div>
    <div class="center" style="bottom:110px;font:500 26px Montserrat;letter-spacing:.12em;color:#e9d4a0">Mix &amp; match for gifting &nbsp;·&nbsp; @TheScentTrailBahamas</div>`,
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const [name, body] of Object.entries(slides)) {
    await p.setContent(`<html><head><style>${css}</style></head><body>${body}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, name + '.png') });
  }
  await b.close();
})();
