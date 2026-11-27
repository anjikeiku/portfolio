const SITE_BASE =
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1'
        ? ''
        : '/portfolio';

function sitePath(path) {
    return `${SITE_BASE}/${path.replace(/^\/+/, '')}`;
}
