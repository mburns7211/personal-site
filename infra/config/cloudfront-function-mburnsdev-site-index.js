// Viewer request for the site: pages are stored as /<page>/index.html,
// so /skills and /skills/ are fetched from the origin as /skills/index.html.
function handler(event) {
    var request = event.request;
    var uri = request.uri;
    if (uri.endsWith('/')) {
        request.uri = uri + 'index.html';
    } else if (uri.lastIndexOf('.') <= uri.lastIndexOf('/')) {
        request.uri = uri + '/index.html';
    }
    return request;
}
