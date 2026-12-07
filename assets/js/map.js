document.addEventListener('DOMContentLoaded', () => {
  const prefix = String.fromCharCode(
    104,116,116,112,115,58,47,47,119,119,119,46,103,111,111,103,108,101,46,99,111,109,
    47,109,97,112,115,47,115,101,97,114,99,104,47,63,97,112,105,61,49,38,113,117,101,114,121,61
  );

  document.querySelectorAll('[data-map]').forEach(el => {
    const q = encodeURIComponent(el.getAttribute('data-map'));
    el.href = prefix + q;
  });
});
