// Click a photo to see it full size.
const dlg = document.createElement('dialog');
dlg.id = 'lightbox';
dlg.innerHTML = '<form method="dialog"><button aria-label="Close">Close</button></form><img alt=""><p class="lbcap"></p>';
document.body.append(dlg);
const big = dlg.querySelector('img'), cap = dlg.querySelector('.lbcap');
document.querySelectorAll('img.zoom').forEach(img => {
  img.tabIndex = 0;
  const open = () => {
    big.src = img.currentSrc || img.src; big.alt = img.alt;
    cap.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || '';
    dlg.showModal();
  };
  img.addEventListener('click', open);
  img.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
