const banner = document.querySelector('.banner');
const clickTag = new URLSearchParams(window.location.search).get('clickTAG');

// Внутри рекламного блока размер задаёт площадка.
if (window.self !== window.top) {
  document.body.style.width = '100%';
}

if (clickTag) {
  try {
    const target = new URL(clickTag);
    if (target.protocol === 'https:' || target.protocol === 'http:') {
      banner.href = target.href;
    }
  } catch {
    // Если ссылка битая, остаётся адрес из HTML.
  }
}
