/** Makes the built app work offline, and asks an installed copy to keep its data. */
export function setUpPwa(): void {
  // Dev has no sw.js, and caching would fight hot reload.
  if (!import.meta.env.PROD) return;

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        /* offline support is optional — the app works without it */
      });
    });
  }

  // The garage lives only in this browser: when installed, ask it not to evict
  // the data if the device runs low on space.
  if (window.matchMedia('(display-mode: standalone)').matches) {
    navigator.storage?.persist?.().catch(() => {});
  }
}
