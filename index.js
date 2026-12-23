(() => {
  if (window.__stQrSingleRowLoaded) return;
  window.__stQrSingleRowLoaded = true;

  // Translate vertical mouse wheel into horizontal scroll when hovering #qr--bar
  document.addEventListener(
    'wheel',
    (event) => {
      if (event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const bar = target.closest('#qr--bar');
      if (!bar) return;

      const maxScroll = bar.scrollWidth - bar.clientWidth;
      if (maxScroll <= 1) return;

      // Let native trackpad horizontal swipe pass through untouched
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.deltaY === 0) return;

      const step = event.deltaMode === 1 ? event.deltaY * 28 : event.deltaY;
      bar.scrollLeft += step;
      event.preventDefault();
    },
    { passive: false }
  );
})();
