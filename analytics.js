/* Artful Scarlet 방문·클릭 분석 (Google Analytics 4, 측정 ID G-PK0L4K100W)
   - 페이지 조회는 GA4가 자동으로 셉니다.
   - 아래 클릭과 의뢰서 제출은 이벤트로 따로 셉니다(GA4 > 보고서 > 참여도 > 이벤트). */
(function () {
  var ID = 'G-PK0L4K100W';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ID);

  // 어느 페이지에서 일어난 일인지
  function page() {
    var p = location.pathname;
    if (p.indexOf('/commission') === 0) return 'commission';
    if (p.indexOf('/web') === 0) return 'digital_dreamers';
    if (p.indexOf('/print') === 0) return 'print';
    if (p.indexOf('/works') === 0) return 'work';
    return 'main';
  }
  // 다른 스크립트에서도 쓸 수 있게: asTrack('generate_lead', {...})
  window.asTrack = function (name, params) {
    try { params = params || {}; params.page_type = page(); gtag('event', name, params); } catch (e) {}
  };

  function text(a) { return (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a, button');
    if (!a) return;
    var href = a.getAttribute('href') || '';

    if (href.indexOf('mailto:') === 0) {
      // 작품 소장 문의는 메일 제목에 작품명이 들어 있음
      var subj = '';
      try { subj = decodeURIComponent((href.split('subject=')[1] || '').split('&')[0]); } catch (err) {}
      asTrack('contact_email_click', { link_text: text(a), email_subject: subj.slice(0, 100) });
    } else if (/kmong\.com/.test(href)) {
      asTrack('kmong_click', { link_text: text(a), link_url: href });
    } else if (/instagram\.com/.test(href)) {
      asTrack('instagram_click', { link_text: text(a), link_url: href });
    } else if (/youtube\.com|litt\.ly|blog\.naver/.test(href)) {
      asTrack('channel_click', { link_text: text(a), link_url: href });
    } else if (/(^|\/)(commission|web|print)\/?$/.test(href.split('#')[0]) || /\/(commission|web|print)\//.test(href)) {
      asTrack('service_detail_click', { link_text: text(a), link_url: href });
    } else if (a.hasAttribute('data-plan')) {
      asTrack('plan_select', { plan: a.getAttribute('data-plan') });
    } else if (href === '#contact' || /의뢰|상담|진단|문의/.test(text(a))) {
      asTrack('cta_click', { link_text: text(a) });
    }
  }, true);
})();
