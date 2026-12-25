/* 작품 페이지: 링크 복사, 영상 재생 */
(function () {
  'use strict';
  var copy = document.getElementById('wk-copy');
  var msg = document.getElementById('wk-copied');
  if (copy) copy.addEventListener('click', function () {
    var url = copy.getAttribute('data-url');
    var fail = function () { msg.textContent = '복사하지 못했어요. 주소: ' + url; };
    if (!navigator.clipboard) { fail(); return; }
    navigator.clipboard.writeText(url).then(function () { msg.textContent = '작품 링크를 복사했어요.'; }, fail);
  });

  var film = document.querySelector('.film__play[data-yt]');
  if (film) film.addEventListener('click', function () {
    var id = film.getAttribute('data-yt');
    var f = document.createElement('iframe');
    f.className = 'film__frame';
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
    f.title = film.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    film.replaceWith(f);
    if (window.asTrack) window.asTrack('video_play', { video_id: id });
  });
})();
