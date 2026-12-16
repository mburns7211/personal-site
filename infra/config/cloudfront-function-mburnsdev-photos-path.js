// Viewer request for /photos/*: the photos bucket stores keys at its root,
// so /photos/<key> is fetched from the origin as /<key>.
function handler(event) {
    var request = event.request;
    request.uri = request.uri.replace(/^\/photos(?=\/)/, '');
    return request;
}
