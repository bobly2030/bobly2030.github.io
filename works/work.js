/* 작품 페이지: 링크 복사, 영상 재생 */
(function () {
  'use strict';
  var copy = document.getElementById('wk-copy');
  var msg = document.getElementById('wk-copied');
  if (copy) copy.addEventListener('click', function () {
    var url = copy.getAttribute('data-url');
    var done = function () { msg.textContent = '작품 링크를 복사했어요.'; };
    // 카톡·인스타 앱 안의 브라우저처럼 clipboard가 막힌 곳을 위한 예비 방법
    var fallback = function () {
      var t = document.createElement('textarea');
      t.value = url;
      t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove();
      copy.focus({ preventScroll: true });
      if (ok) done(); else msg.textContent = '복사하지 못했어요. 주소: ' + url;
    };
    if (!navigator.clipboard) { fallback(); return; }
    navigator.clipboard.writeText(url).then(done, fallback);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.film__play'), function (film) {
    film.addEventListener('click', function () {
    var ig = film.getAttribute('data-ig');
    var id = ig || film.getAttribute('data-yt');
    var f = document.createElement('iframe');
    f.className = 'film__frame' + (ig ? ' film__frame--ig' : '');
    f.src = ig ? 'https://www.instagram.com/reel/' + id + '/embed/' : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
    f.title = film.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    film.replaceWith(f);
    if (window.asTrack) window.asTrack('video_play', { video_id: id });
    });
  });
})();
