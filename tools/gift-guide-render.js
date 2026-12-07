// Holiday gift guide built only from real product photos.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const D = process.argv[2];   // folder with photos
const OUT = process.argv[3];
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Cinzel:wght@500;600&family=Montserrat:wght@400;500&display=block');
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#0b0a09;overflow:hidden;position:relative;color:#fff}
.gold{background:linear-gradient(180deg,#f6e3a1 0%,#d9b25f 45%,#b8873a 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.brand{position:absolute;top:56px;left:0;right:0;text-align:center;font:600 24px Cinzel;letter-spacing:.32em;color:#d9b25f}
.brand:before,.brand:after{content:"";display:inline-block;width:110px;height:1px;background:#b8873a;vertical-align:middle;margin:0 24px}
.kick{font:500 22px Montserrat;letter-spacing:.35em;color:#e9d4a0;text-transform:uppercase}
.h{font:500 100px/1 'Cormorant Garamond'}
.h2{font:500 72px/1.05 'Cormorant Garamond'}
.sub{font:italic 500 36px 'Cormorant Garamond';color:#f1e6cc}
.center{position:absolute;left:0;right:0;text-align:center}
.photo{position:absolute;background-size:cover;background-position:center;border:1px solid rgba(217,178,95,.55);box-shadow:0 30px 60px rgba(0,0,0,.6)}
.ib{font:500 15px Montserrat;letter-spacing:.25em;color:#d9b25f;text-transform:uppercase;display:block;margin-bottom:6px}
.nm{font:600 38px/1.1 'Cormorant Garamond';color:#fff;display:block}
.ds{font:italic 500 27px/1.25 'Cormorant Garamond';color:#e9d4a0;display:block;margin-top:6px}
.side{position:absolute;left:660px;right:56px;top:340px}
.side .it{border-top:1px solid rgba(217,178,95,.45);padding:44px 0}
.side .it:last-child{border-bottom:1px solid rgba(217,178,95,.45)}
.cols{position:absolute;left:0;right:0;display:flex}
.cols .c{position:absolute;transform:translateX(-50%);text-align:center;width:250px}
.cols .nm{font-size:30px}
.cols .ib{font-size:13px}
.swipe{font:500 20px Montserrat;letter-spacing:.3em;color:#e9d4a0;text-transform:uppercase}
.pill{display:inline-block;border:1.5px solid #d9b25f;padding:22px 54px;font:500 30px Montserrat;letter-spacing:.2em;color:#fff;text-transform:uppercase;background:rgba(0,0,0,.6)}
.grid{position:absolute;left:70px;right:70px;top:330px;display:grid;grid-template-columns:1fr 1fr;column-gap:60px}
.col h3{font:500 22px Montserrat;letter-spacing:.35em;color:#d9b25f;margin-bottom:14px;text-transform:uppercase}
.gi{border-top:1px solid rgba(217,178,95,.35);padding:8px 0}
.gi .ib{font-size:13px;margin-bottom:2px}
.gi .nm{font-size:29px}
`;
const brand = `<div class="brand">THE SCENT TRAIL</div>`;
const photo = (f, x, y, w, h, pos = 'center') => `<div class="photo" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${img(f)});background-position:${pos}"></div>`;
const it = (n, d) => `<div class="it"><span class="ib">Inspired by</span><span class="nm">${n}</span><span class="ds">${d}</span></div>`;
const col = (x, n) => `<div class="c" style="left:${x}px"><span class="ib">Inspired by</span><span class="nm">${n}</span></div>`;
const head = (kick, h, top = 120) => `<div class="center" style="top:${top}px"><div class="kick">${kick}</div><div class="h2 gold" style="margin-top:12px">${h}</div></div>`;

const her = ['Lattafa Yara Pink','Burberry Her','Kayali Vanilla 28','Carolina Herrera Good Girl','Jimmy Choo I Want Choo','Valentino Donna Born in Roma','Baccarat Rouge 540','Bond No. 9 Greenwich Village'];
const him = ['YSL MYSLF','Versace Dylan Blue','Rabanne 1 Million','Versace Eros','CH Bad Boy Cobalt Elixir','Dior Sauvage','Dior Sauvage Elixir','Bleu de Chanel','Creed Aventus','JPG Le Male Elixir','Valentino Uomo Born in Roma'];

const slides = {
  '01-cover': `${brand}
    <div class="center" style="top:120px"><div class="kick">10ml roll-on fragrance oils</div>
    <div class="h gold" style="margin-top:20px">The Holiday Gift Guide</div>
    <div class="sub" style="margin-top:18px">Gifts that leave a trail.</div></div>
    ${photo('lineup.jpg', 0, 450, 1080, 600)}
    <div class="center sub" style="top:1110px;font-size:34px">19 scents inspired by the ones you love.</div>
    <div class="center swipe" style="bottom:56px">Swipe to shop &nbsp;→</div>`,
  '02-for-her': `${brand}${head('For her', 'Sweet. Soft. Unforgettable.')}
    ${photo('her.jpg', 56, 330, 570, 860)}
    <div class="side">${it('Carolina Herrera Good Girl', 'Sweet, spicy &amp; sexy')}${it('Lattafa Yara Pink', 'Soft, candy-like &amp; creamy')}${it('Burberry Her', 'Fruity, adventurous &amp; youthful')}</div>
    <div class="center swipe" style="bottom:56px">Swipe &nbsp;→</div>`,
  '03-for-him': `${brand}${head('For him', 'Fresh. Dark. Magnetic.')}
    ${photo('him.jpg', 56, 330, 570, 860)}
    <div class="side">${it('CH Bad Boy Cobalt Elixir', 'Dark, earthy &amp; powerful')}${it('Versace Eros', 'Fresh, smooth &amp; versatile')}${it('Dior Sauvage', 'Pepper, lavender &amp; patchouli')}</div>
    <div class="center swipe" style="bottom:56px">Swipe &nbsp;→</div>`,
  '04-fresh': `${brand}${head('Fresh &amp; clean', 'For the one who has it all.', 104)}
    ${photo('p1c.jpg', 0, 250, 1080, 920)}
    <div class="cols" style="top:1190px">${col(154, 'Bleu de Chanel')}${col(538, 'Bond No. 9 Greenwich Village')}${col(929, 'Creed Aventus')}</div>`,
  '05-bold': `${brand}${head('Bold &amp; warm', 'Made for holiday nights.', 104)}
    ${photo('p2c.jpg', 0, 250, 1080, 920)}
    <div class="cols" style="top:1190px">${col(142, 'JPG Le Male Elixir')}${col(400, 'Valentino Uomo Born in Roma')}${col(665, 'Dior Sauvage Elixir')}${col(935, 'Baccarat Rouge 540')}</div>`,
  '06-full-collection': `${brand}${head("Can't decide?", 'Shop all 19', 120)}
    <div class="grid">
      <div class="col"><h3>For her</h3>${her.map(n => `<div class="gi"><span class="ib">Inspired by</span><span class="nm">${n}</span></div>`).join('')}</div>
      <div class="col"><h3>For him</h3>${him.map(n => `<div class="gi"><span class="ib">Inspired by</span><span class="nm">${n}</span></div>`).join('')}</div>
    </div>`,
  '07-order': `${brand}
    <div class="center" style="top:120px"><div class="kick">The perfect gift</div>
    <div class="h2 gold" style="margin-top:16px">Give a signature scent.</div>
    <div class="sub" style="margin-top:14px">Order early for Christmas.</div></div>
    ${photo('p2c.jpg', 110, 340, 860, 732)}
    <div class="center" style="bottom:170px"><div class="pill">DM “GIFT” to order</div></div>
    <div class="center" style="bottom:95px;font:500 24px Montserrat;letter-spacing:.12em;color:#e9d4a0">Mix &amp; match for gifting &nbsp;·&nbsp; @TheScentTrailBahamas</div>`,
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
