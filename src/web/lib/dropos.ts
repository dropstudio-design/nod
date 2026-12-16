const DROPOS_HOST_SUFFIX = '.dropstudio.design';

function isDropOSHost(hostname: string) {
  return hostname === DROPOS_HOST_SUFFIX.slice(1) || hostname.endsWith(DROPOS_HOST_SUFFIX);
}

export function isDropOSBrand() {
  return document.documentElement.dataset.brand === 'dropos';
}

export function isDropOSEmbedded() {
  return document.documentElement.dataset.embed === 'panel';
}

export function signalDropOSReady() {
  if (!isDropOSEmbedded() || window.parent === window || !document.referrer) return;
  try {
    const parent = new URL(document.referrer);
    if (parent.protocol === 'https:' && isDropOSHost(parent.hostname)) {
      window.parent.postMessage({ type: 'nod:ready', version: 1 }, parent.origin);
    }
  } catch {}
}

export function initializeDropOSPresentation() {
  const query = new URLSearchParams(window.location.search);
  const embedded = query.get('embed') === 'panel' && isDropOSHost(window.location.hostname);
  const themed = embedded || query.get('theme') === 'dropos';
  if (embedded) document.documentElement.dataset.embed = 'panel';
  if (themed) {
    document.documentElement.dataset.brand = 'dropos';
    return Promise.all([import('../dropos-tokens.css'), import('../dropos.css')]).then(() => {});
  }
}
