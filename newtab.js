// 极简搜索：回车提交到 Bing，按 / 快速聚焦
const form = document.getElementById('s');
const input = document.getElementById('q');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) { input.focus(); return; }
  location.href = 'https://www.bing.com/search?q=' + encodeURIComponent(q);
});

addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== input) {
    e.preventDefault();
    input.focus();
    input.select();
  }
});

input.focus();
