const DROPOS_HOST_SUFFIX = '.dropstudio.design';

function isDropOSHost(hostname: string) {
  return hostname === DROPOS_HOST_SUFFIX.slice(1) || hostname.endsWith(DROPOS_HOST_SUFFIX);
}

export function initializeDropOSPresentation() {
  const query = new URLSearchParams(window.location.search);
  const embedded = query.get('embed') === 'panel' && isDropOSHost(window.location.hostname);
  const themed = embedded || query.get('theme') === 'dropos';
  if (embedded) document.documentElement.dataset.embed = 'panel';
  if (themed) document.documentElement.dataset.brand = 'dropos';
}
