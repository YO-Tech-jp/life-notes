// /assets/js/price-toggle.js
document.addEventListener('DOMContentLoaded', () => {
  const toggleSwitch = document.getElementById('priceToggle');
  const STORAGE_KEY = 'showAmazonPrice';

  if (!toggleSwitch) return;

  // 1. ページ読み込み時に前回の状態を復元（初回はON＝表示状態）
  const savedState = localStorage.getItem(STORAGE_KEY);
  const isShow = savedState === null ? true : savedState === 'true';

  toggleSwitch.checked = isShow;
  document.body.classList.toggle('hide-amazon-price', !isShow);

  // 2. スイッチ切り替え時の処理
  toggleSwitch.addEventListener('change', (e) => {
    const checked = e.target.checked;
    document.body.classList.toggle('hide-amazon-price', !checked);
    // 状態をブラウザに保存（シェーバーページ等に移動しても引き継がれる）
    localStorage.setItem(STORAGE_KEY, checked);
  });
});
