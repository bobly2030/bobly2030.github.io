/* 작품별 페이지 생성기: app.js의 WORKS를 읽어 works/<작품>/index.html을 만든다.
   사용법: node tools/build-works.js            (전체)
          node tools/build-works.js --draft id1 id2  (고른 작품만, 검색 제외 상태로)
   작품 정보는 app.js에서만 고치고 이 스크립트를 다시 실행한다. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://bobly2030.github.io/';
const CSS_V = '20261225f';

const args = process.argv.slice(2);
const draft = args.includes('--draft');
const only = args.filter((a) => !a.startsWith('--'));

const src = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const block = src.match(/var WORKS = (\[[\s\S]*?\n  \]);/);
if (!block) throw new Error('app.js에서 WORKS를 찾지 못했습니다.');
const WORKS = new Function('return ' + block[1])();
const unknown = only.filter((id) => !WORKS.some((w) => w.id === id));
if (unknown.length) throw new Error('없는 작품: ' + unknown.join(', '));
const targets = only.length ? WORKS.filter((w) => only.includes(w.id)) : WORKS;
const built = new Set(targets.map((w) => w.id));

// 작품별 유튜브 쇼츠(작품당 최대 2편, 앞에 적은 영상이 먼저 보인다)
// 인스타 릴스는 'ig:릴스코드'로 적고 미리보기를 images/works/reel-릴스코드.jpg에 둔다
const FILMS = {
  'serenade-of-stillness': ['jZGCnBkrHtY', 'G9psMjrBqs0'],
  'whispers-of-the-lotus': ['0MkZvwpUwUY', 'zW2d5Ay2tTk'],
  'where-the-lotus-calls': ['9_2k3HZR3_U'],
  'lotus-path': ['MGsjaluQhEE', 'hqcpNlLvR-0'],
  'touch': ['YEo269J3vAg'],
  'like-venus': ['0JuXFsE6oT0'],
  'tree-of-stillness': ['NuN0CL4gT5Q'],
  'harmony-in-nature': ['lQjHYOvi27w'],
  'yellow-umbrella': ['jTWSV3g_7N8'],
  'playful-moments': ['F-Z6kWVQe3U', '_FC7ZfbOTbY'],
  'coffee-time': ['3li3XvIKb2I', 'QAvP1qTmKsE'],
  'peaceful-stretch': ['kK-2vAjELzI', 'XfXtT-8nlLM'],
  'hope': ['U2dqiGbh2X4'],
  'connection': ['zJJ7L5hR8VA'],
  'melody-by-the-sea': ['zUt2fi2yX7A'],
  'a-dream-embroidered-with-stars': ['LeU1WKwV_lc'],
  'picnic': ['HPoF1sHrMyY'],
  'the-bakers-touch': ['ARu3BzKB6lw'],
  'baking-joy': ['NrNNTOSkKIs'],
  'the-bread-garden': ['iSdpzSA2wMY'],
  'the-way-to-you': ['ig:C0kY08XSkLj'],
  'fanfare-1-festival-of-my-life': ['ig:CpjAw7ujSvP'],
  'walk-with-scarlet-and-cat': ['ig:C5UrrrNRngG'],
  'dreams-carried-by-the-wind': ['ig:C62X-iPR9jD'],
  'mystical-voyage-with-butterfly': ['ig:C62X-iPR9jD'],
  'fanfare-2-bloom-like-wild-flowers': ['ig:C62X-iPR9jD'],
  'with-you': ['ig:C62X-iPR9jD']
};

// 한 작품이 아니라 전시장을 담은 영상: 제목을 '작품 영상' 대신 이 말로 보여 준다
const FILM_TITLE = {
  'ig:C62X-iPR9jD': '전시 현장 영상'
};

// 영상 대신 작업 과정 사진이 있는 작품(images/works/ 안의 파일 이름)
const PROCESS = {
  'lovely-kitty': 'process-lovely-kitty.jpg',
  'road-to-dream': 'process-road-to-dream.jpg',
  'cozy-greeting': 'process-cozy-greeting.jpg'
};

// 그림 속 소재. 제목·설명·본문의 '소재' 칸에 함께 쓴다(검색하는 말에 맞추되 그림에 있는 것만 적는다)
const SUBJECTS = {
  'serenade-of-stillness': ['연꽃', '고양이', '커피'],
  'whispers-of-the-lotus': ['연꽃', '고양이', '책'],
  'where-the-lotus-calls': ['연꽃', '고양이'],
  'lotus-path': ['연꽃', '고양이'],
  'touch': ['연꽃'],
  'like-venus': ['연꽃'],
  'tree-of-stillness': ['요가', '고양이'],
  'harmony-in-nature': ['요가', '고양이', '나무'],
  'yellow-umbrella': ['노란 우산', '고양이', '눈'],
  'playful-moments': ['고양이'],
  'coffee-time': ['커피'],
  'peaceful-stretch': ['요가', '고양이'],
  'hope': ['바다', '고양이'],
  'prayer': ['기도', '고양이', '들판'],
  'connection': ['어린 왕자', '나무'],
  'melody-by-the-sea': ['바다', '조가비', '고양이'],
  'picnic': ['피크닉', '고양이'],
  'a-dream-embroidered-with-stars': ['오로라', '밤하늘', '꽃'],
  'the-bakers-touch': ['빵', '고양이'],
  'baking-joy': ['빵', '고양이'],
  'the-bread-garden': ['빵', '어린 왕자', '고양이'],
  'the-way-to-you': ['꽃바구니', '산책'],
  'dreams-carried-by-the-wind': ['자전거', '꽃', '구름'],
  'mystical-voyage-with-butterfly': ['나비', '자전거'],
  'fanfare-1-festival-of-my-life': ['트럼펫', '노란 꽃'],
  'fanfare-2-bloom-like-wild-flowers': ['들꽃', '트럼펫'],
  'lovely-kitty': ['고양이'],
  'cozy-greeting': ['고양이'],
  'road-to-dream': ['꽃바구니', '나무'],
  'walk-with-scarlet-and-cat': ['고양이', '산책'],
  'with-you': ['강아지', '산책']
};
WORKS.forEach((w) => { if (!SUBJECTS[w.id]) throw new Error('SUBJECTS에 소재를 적어 주세요: ' + w.id); });

const koName = (w) => w.ko.split(' · ')[0]; // '팡파레 1 · The Festival…'처럼 영문이 붙은 제목 정리
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const won = (p) => Number(p.replace(/[^0-9]/g, '')) * 10000;

function imageSize(file) { // JPEG 크기 읽기(화면이 덜컹거리지 않게 width/height를 넣기 위함)
  const b = fs.readFileSync(path.join(ROOT, file));
  for (let i = 2; i < b.length;) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('이미지 크기를 읽지 못했습니다: ' + file);
}

function mailto(w) { // app.js의 buildMailto와 같은 양식
  const subject = `[Artful Scarlet] ${w.en} (${w.ko}) 소장 문의`;
  const body = ['안녕하세요, Youhwa 작가님.', '', '작품 소장 관련하여 문의드립니다.', '',
    `· 작품: ${w.en} (${w.ko})`, `· 사이즈: ${w.size}`, '· 재료: Acrylic on canvas',
    `· 가격: ${w.origPrice ? `${w.price} (정가 ${w.origPrice})` : w.price}`, '',
    '성함:', '연락처:', '문의 내용:', '', '감사합니다.'].join('\n');
  return `mailto:bobly2030@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function related(w) { // 같은 시리즈에서 다음 작품 3점, 모자라면 전체에서 채움
  const after = WORKS.slice(WORKS.indexOf(w) + 1).concat(WORKS.slice(0, WORKS.indexOf(w)));
  const same = after.filter((x) => x.cats.some((c) => w.cats.includes(c)));
  return same.concat(after.filter((x) => !same.includes(x))).slice(0, 3);
}

function page(w) {
  const url = `${SITE}works/${w.id}/`;
  const { w: iw, h: ih } = imageSize(w.img);
  const og = `images/works/og-${w.id}.jpg`;
  const ogImg = fs.existsSync(path.join(ROOT, og)) ? og : w.img;
  const first = w.desc[0].split(/(?<=[.요다])\s/)[0];
  const subjects = SUBJECTS[w.id];
  const desc = `${subjects.join('·')} 그림 '${koName(w)}(${w.en})'. ${first} 작가 Youhwa의 아크릴 원화, ${w.size}.`;
  const title = `${koName(w)} (${w.en}) | ${subjects.slice(0, 2).join('·')} 그림 원화 - Youhwa`;
  const small = w.cats.includes('small');
  const price = w.sold ? 'Sold Out (소장 완료)'
    : (w.origPrice ? `<del>${w.origPrice}</del> ${w.price}` : w.price);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['VisualArtwork', 'Product'], '@id': url + '#work', name: `${w.en} (${w.ko})`, url,
        image: SITE + w.img, description: w.desc.join(' '), artform: 'Painting', artMedium: 'Acrylic on canvas',
        keywords: subjects.map((x) => x + ' 그림').join(', '),
        size: w.size, creator: { '@type': 'Person', '@id': SITE + '#artist', name: 'Youhwa', url: SITE },
        brand: { '@type': 'Brand', name: 'Artful Scarlet' },
        ...(w.award ? { award: w.award } : {}),
        offers: {
          '@type': 'Offer', url, priceCurrency: 'KRW', price: won(w.price),
          availability: 'https://schema.org/' + (w.sold ? 'SoldOut' : 'InStock'),
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'KRW' },
            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'KR' },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
              transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 5, unitCode: 'DAY' }
            }
          },
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'KR',
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 7,
            returnMethod: 'https://schema.org/ReturnByMail',
            returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility'
          }
        }
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Artful Scarlet', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Works', item: SITE + '#works' },
          { '@type': 'ListItem', position: 3, name: `${w.en} (${w.ko})`, item: url }
        ]
      }
    ]
  };
  const films = FILMS[w.id] || [];
  const process = films.length ? null : PROCESS[w.id];
  const processSize = process && imageSize('images/works/' + process);

  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="theme-color" content="#FAF8F5">${draft ? '\n  <meta name="robots" content="noindex">' : ''}
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Artful Scarlet">
  <meta property="og:title" content="${esc(`${w.ko} · ${w.en}`)}">
  <meta property="og:description" content="${esc(`${first} ${w.hole} 아크릴 원화, 작가 Youhwa.`)}">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}${ogImg}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url}">
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2).replace(/</g, '\\u003c')}
  </script>
  <link rel="icon" type="image/png" href="../../images/favicon.png">
  <link rel="apple-touch-icon" href="../../images/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@600;700;900&family=Gowun+Batang:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../style.css?v=20261225a">
  <link rel="stylesheet" href="../work.css?v=${CSS_V}">
  <script src="../../analytics.js?v=4"></script>
</head>
<body class="work-page">
  <a class="skip-link" href="#main">본문 바로가기</a>
  <header class="site-header">
    <div class="site-header__inner">
      <a class="brand" href="../../" aria-label="Artful Scarlet 홈으로">
        <img class="brand__mark" src="../../images/artful-scarlet-logo.jpg" alt="" width="44" height="44">
        <span class="brand__text"><span class="brand__name">Artful Scarlet</span><span class="brand__sub">Artist Youhwa</span></span>
      </a>
      <a class="site-header__cta wk-all" href="../../#works">전체 작품</a>
    </div>
  </header>

  <main id="main" class="container wk">
    <nav class="wk-crumb" aria-label="현재 위치"><a href="../../">Artful Scarlet</a> / <a href="../../#works">Works</a> / <span aria-current="page">${esc(w.ko)}</span></nav>

    <article class="wk-main">
      <figure class="wk-figure">
        <img src="../../${w.img}" alt="${esc(`${w.en} (${w.ko}), 작가 Youhwa의 아크릴 원화 ${w.size}`)}" width="${iw}" height="${ih}" fetchpriority="high">
      </figure>

      <div class="wk-info">
        <p class="wk-no">No. ${pad(w.no)}</p>
        <h1 class="wk-title"><span class="wk-title__en" lang="en">${esc(w.en)}</span> <span class="wk-title__ko">${esc(w.ko)}</span></h1>
${w.expo ? `        <p class="wk-badge wk-badge--expo">${esc(w.expo)} 전시작</p>\n` : ''}${w.award ? `        <p class="wk-badge">${esc(w.award)}</p>\n` : ''}        <dl class="wk-specs">
          <div><dt>크기</dt><dd>${esc(w.size)}</dd></div>
          <div><dt>재료</dt><dd>캔버스에 아크릴</dd></div>
          <div><dt>소재</dt><dd>${esc(subjects.join(', '))}</dd></div>
          <div><dt>${w.sold ? '상태' : '소장가'}</dt><dd class="wk-price">${price}</dd></div>
        </dl>
        <p class="wk-note">${w.sold ? '이 작품은 소장이 완료되었습니다. 비슷한 분위기의 그림은 맞춤 의뢰로 만나 보실 수 있어요.' : (small ? '원목 액자와 배송비가 포함된 가격입니다.' : '액자 없이 모서리까지 마감된 캔버스이며, 배송비가 포함된 가격입니다.')}</p>
        <div class="wk-actions">
          ${w.sold ? '<a class="btn btn--primary" href="../../commission/">맞춤 그림 알아보기</a>' : `<a class="btn btn--primary" href="${esc(mailto(w))}">이 작품 소장 문의</a>`}
          <button class="btn btn--outline" type="button" id="wk-copy" data-url="${url}">링크 복사</button>
        </div>
        <p class="wk-copied" id="wk-copied" role="status"></p>
      </div>
    </article>

    <section class="wk-story${films.length || process ? ` wk-story--film${films.length > 1 || process ? ' wk-story--two' : ''}` : ''}" aria-labelledby="wk-story-title">
      <div class="wk-story__text">
        <h2 id="wk-story-title">그림 이야기</h2>
${w.quoteKo ? `        <blockquote class="wk-quote">${esc(w.quoteKo)}</blockquote>\n` : ''}${w.desc.map((p) => `        <p>${esc(p)}</p>`).join('\n')}
      </div>
${films.length ? `      <div class="wk-films${films.length > 1 ? ' wk-films--two' : ''}">
        <h2>${FILM_TITLE[films[0]] || '작품 영상'}</h2>
${FILM_TITLE[films[0]] ? '        <p>2024 서울 일러스트코리아에 걸린 모습입니다.</p>\n' : ''}        <div class="wk-films__list">
${films.map((id, i) => `          <button class="film__play" type="button" ${id.startsWith('ig:') ? `data-ig="${id.slice(3)}"` : `data-yt="${id}"`} aria-label="${esc(w.en)} 영상${films.length > 1 ? ` ${i + 1}` : ''} 재생">
            <img src="${id.startsWith('ig:') ? `../../images/works/reel-${id.slice(3)}.jpg"` : `https://i.ytimg.com/vi/${id}/oar2.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'"`} alt="" loading="lazy" width="270" height="480">
            <span class="film__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>
          </button>`).join('\n')}
        </div>
      </div>\n` : ''}${process ? `      <div class="wk-process">
        <h2>작업 과정</h2>
        <img src="../../images/works/${process}" alt="${esc(`${w.en} (${koName(w)}) 스케치부터 완성까지의 작업 과정`)}" width="${processSize.w}" height="${processSize.h}" loading="lazy">
      </div>\n` : ''}    </section>

    <section class="wk-more" aria-labelledby="wk-more-title">
      <h2 id="wk-more-title">함께 보면 좋은 작품</h2>
      <ul>
${related(w).map((r) => { const s = imageSize(r.img); return `        <li><a href="${built.has(r.id) ? `../${r.id}/` : `../../#work-${r.id}`}"><img src="../../${r.img}" alt="" width="${s.w}" height="${s.h}" loading="lazy"><span class="wk-more__en" lang="en">${esc(r.en)}</span><span class="wk-more__ko">${esc(r.ko)} · ${esc(r.hole)}</span></a></li>`; }).join('\n')}
      </ul>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__id">
          <a class="brand" href="../../"><img class="brand__mark" src="../../images/artful-scarlet-logo.jpg" alt="" width="44" height="44" loading="lazy"><span class="brand__text"><span class="brand__name">Artful Scarlet</span><span class="brand__sub">Artist Youhwa</span></span></a>
          <p class="site-footer__slogan">삶을 한 겹씩, 유화하다.</p>
        </div>
        <nav class="site-footer__nav" aria-label="푸터 메뉴"><ul>
          <li><a href="../../#works">Works</a></li>
          <li><a href="../../#artist">Artist</a></li>
          <li><a href="../../commission/">Commission</a></li>
          <li><a href="../../#contact">Contact</a></li>
        </ul></nav>
      </div>
      <div class="site-footer__bottom">
        <p>© 2026 Artful Scarlet · Youhwa. All rights reserved.</p>
        <p class="site-footer__motto">스쳐 가는 순간을, 오래 머무는 그림으로.</p>
      </div>
    </div>
  </footer>
  <script src="../work.js?v=${CSS_V}"></script>
</body>
</html>
`;
}

targets.forEach((w) => {
  const dir = path.join(ROOT, 'works', w.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(w));
});
console.log(`작품 페이지 ${targets.length}개 생성${draft ? ' (검색 제외)' : ''}`);

if (!draft && !only.length) { // 전체 생성 때는 메인 목록과 사이트맵도 함께 맞춘다
  // 메인 작품 목록: 자바스크립트를 실행하지 않는 검색 로봇도 작품 링크를 따라갈 수 있게 HTML에 넣어 둔다(화면은 app.js가 다시 그린다)
  const cards = WORKS.map((w) => `          <article class="work-card"><a class="work-card__btn" href="works/${w.id}/"><figure class="work-card__media"><img src="${w.img}" alt="${esc(`${w.en} (${koName(w)}), ${SUBJECTS[w.id].join('·')} 그림`)}" width="1200" height="1500" loading="lazy" decoding="async"></figure><div class="work-card__info"><h3 class="work-card__en">${esc(w.en)}</h3><p class="work-card__ko">${esc(w.ko)}</p></div></a></article>`).join('\n');
  replaceIn('index.html', /<!-- works:start -->[\s\S]*?<!-- works:end -->/, `<!-- works:start -->\n${cards}\n          <!-- works:end -->`);

  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const urls = WORKS.map((w) => `  <url>
    <loc>${SITE}works/${w.id}/</loc>
    <lastmod>${today}</lastmod>
    <image:image><image:loc>${SITE}${w.img}</image:loc></image:image>
  </url>`).join('\n');
  replaceIn('sitemap.xml', /<!-- works:start -->[\s\S]*?<!-- works:end -->/, `<!-- works:start -->\n${urls}\n  <!-- works:end -->`);
}

function replaceIn(file, re, text) {
  const p = path.join(ROOT, file);
  const old = fs.readFileSync(p, 'utf8');
  if (!re.test(old)) throw new Error(file + '에서 작품 목록 자리를 찾지 못했습니다.');
  fs.writeFileSync(p, old.replace(re, () => text));
}
