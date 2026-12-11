// /assets/js/price-toggle.js
document.addEventListener('DOMContentLoaded', () => {
  // data-toggle-target 属性を持つすべてのスイッチを取得
  const toggles = document.querySelectorAll('[data-toggle-target]');

  toggles.forEach((toggle) => {
    const targetName = toggle.dataset.toggleTarget;
    // 「ページパス ＋ ターゲット名」で一意の保存キーを作成（完全個別管理）
    const storageKey = `toggleState_${location.pathname}_${targetName}`;

    // 表示切り替えを実行する関数
    const updateVisibility = (isShow) => {
      // 同じ targetName を持つすべての要素（trなど）を取得して切り替え
      const targets = document.querySelectorAll(`[data-toggle-group="${targetName}"]`);
      targets.forEach((el) => {
        el.classList.toggle('is-toggle-hidden', !isShow);
      });
    };

    // 1. 初期状態の復元（未保存なら true = 表示）
    const saved = localStorage.getItem(storageKey);
    const isShow = saved === null ? true : saved === 'true';

    toggle.checked = isShow;
    updateVisibility(isShow);

    // 2. スイッチ操作時の処理
    toggle.addEventListener('change', (e) => {
      const checked = e.target.checked;
      updateVisibility(checked);
      localStorage.setItem(storageKey, checked);
    });
  });
});

