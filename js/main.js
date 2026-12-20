(function () {
  'use strict';

  var FALLBACK_URL = 'https://google.com';

  // Ищем clickTAG в query-строке без учета регистра: clickTAG / clickTag / clicktag
  function getClickTag() {
    var params = new URLSearchParams(window.location.search);
    var found = null;
    params.forEach(function (value, key) {
      if (found === null && key.toLowerCase() === 'clicktag') {
        found = value;
      }
    });
    return found;
  }

  // Пропускаем только http(s): javascript: и data: заменяются на запасную ссылку (защита от XSS)
  function safeUrl(raw) {
    if (!raw) return FALLBACK_URL;
    try {
      var url = new URL(raw, window.location.href);
      return (url.protocol === 'http:' || url.protocol === 'https:') ? url.href : FALLBACK_URL;
    } catch (e) {
      return FALLBACK_URL;
    }
  }

  var banner = document.getElementById('banner');
  if (banner) {
    banner.href = safeUrl(getClickTag());
  }
})();
