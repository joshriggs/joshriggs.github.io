/* ── Image lightbox ──
   Click any content image on a project page to view it larger.
   Opt an image out by giving it the class "no-zoom". */
(function () {
  const images = document.querySelectorAll('.pd-top img:not(.no-zoom), .pd-main img:not(.no-zoom)');
  if (!images.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Expanded image');
  dialog.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
    '<img class="lightbox-img" alt="">';
  document.body.appendChild(dialog);

  const big = dialog.querySelector('.lightbox-img');

  function open(img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dialog.showModal();
  }

  images.forEach((img) => {
    img.classList.add('is-zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Expand image: ' + img.alt);
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(img);
      }
    });
  });

  // Clicking anywhere (backdrop, image or close button) closes it; Esc is built in.
  dialog.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => big.removeAttribute('src'));
})();
