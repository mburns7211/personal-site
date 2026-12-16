// Viewer response for /photos/*: photos are stored as binary/octet-stream, so
// serve them as image/jpeg and let browsers cache them (they never change).
// Leaves the SPA's index.html fallback (text/html) untouched.
function handler(event) {
    var response = event.response;
    var type = response.headers['content-type'] ? response.headers['content-type'].value : '';
    if (response.statusCode !== 200 || type.indexOf('text/html') === 0) {
        return response;
    }
    if (/\.jpe?g$/i.test(event.request.uri) && (type === '' || /octet-stream/.test(type))) {
        response.headers['content-type'] = { value: 'image/jpeg' };
    }
    response.headers['cache-control'] = { value: 'public, max-age=604800, immutable' };
    return response;
}
