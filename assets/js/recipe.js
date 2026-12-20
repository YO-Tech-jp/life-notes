document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('rcp-grid');
  const searchInput = document.getElementById('rcp-search');
  const modal = document.getElementById('rcp-modal');
  const modalBody = document.getElementById('rcp-md');
  const closeBtn = document.getElementById('rcp-close');

  let recipes = [];
  const basePath = location.pathname.endsWith('/recipe') ? './recipe' : '.';

  fetch(`${basePath}/recipes.json`)
    .then(res => {
      if (!res.ok) throw new Error('JSON読み込み失敗');
      return res.json();
    })
    .then(data => {
      recipes = data;
      renderCards(recipes);
    })
    .catch(err => {
      console.error(err);
      grid.innerHTML = '<p>レシピデータの読み込みに失敗しました。</p>';
    });

  function openModal(mdFile, imgFile) {
    const modalImgHtml = imgFile
      ? `<img src="${basePath}/images/${imgFile}" alt="完成写真" class="rcp-modal-img" onerror="this.style.display='none'">`
      : '';

    fetch(`${basePath}/items/${mdFile}`)
      .then(res => {
        if (!res.ok) throw new Error('MD読み込み失敗');
        return res.text();
      })
      .then(mdText => {
        modalBody.innerHTML = modalImgHtml + marked.parse(mdText);
        modal.classList.add('is-open');
      })
      .catch(err => {
        console.error(err);
        modalBody.innerHTML = '<p>レシピ詳細の読み込みに失敗しました。</p>';
        modal.classList.add('is-open');
      });
  }

  function renderCards(list) {
    if (!list.length) {
      grid.innerHTML = '<p>該当するレシピが見つかりませんでした。</p>';
      return;
    }

    grid.innerHTML = list.map(item => {
      const thumbHtml = item.image
        ? `<img src="${basePath}/images/${item.image}" alt="${item.title}" class="rcp-thumb" onerror="this.outerHTML='<div class=\\'rcp-thumb\\' aria-label=\\'No Image\\'>🍳</div>'">`
        : `<div class="rcp-thumb" aria-label="No Image">🍳</div>`;

      const metaParts = [];
      if (item.time) metaParts.push(`⏱ ${item.time}`);
      if (item.calories) metaParts.push(`🔥 ${item.calories}`);
      const metaHtml = metaParts.length
        ? `<div class="rcp-meta">${metaParts.join(' ／ ')}</div>`
        : '';

      return `
        <article class="rcp-card" data-md="${item.mdFile}" data-image="${item.image || ''}">
          ${thumbHtml}
          <div class="rcp-body">
            ${metaHtml}
            <h3 class="rcp-title">${item.title}</h3>
            <p class="rcp-desc">${item.description || ''}</p>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.rcp-card').forEach(card => {
      card.addEventListener('click', () => {
        openModal(card.dataset.md, card.dataset.image);
      });
    });
  }

  searchInput.addEventListener('input', e => {
    const kw = e.target.value.trim().toLowerCase();
    const filtered = recipes.filter(r =>
      (r.title && r.title.toLowerCase().includes(kw)) ||
      (r.description && r.description.toLowerCase().includes(kw))
    );
    renderCards(filtered);
  });

  const closeModal = () => modal.classList.remove('is-open');
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

});

