import 'dart:js_interop';

@JS('document')
external _DomDocument get _document;

extension type _DomDocument._(JSObject _) implements JSObject {
  external _DomAnchor createElement(String tagName);
  external _DomElement? get body;
}

extension type _DomElement._(JSObject _) implements JSObject {
  external void appendChild(JSObject child);
  external void removeChild(JSObject child);
}

extension type _DomAnchor._(JSObject _) implements JSObject {
  external set href(String value);
  external set download(String value);
  external void click();
}

Future<bool> saveJsonTextFile({
  required String fileName,
  required String content,
}) async {
  final anchor = _document.createElement('a')
    ..href = 'data:application/json;charset=utf-8,${Uri.encodeComponent(content)}'
    ..download = fileName;
  final body = _document.body;
  body?.appendChild(anchor);
  anchor.click();
  body?.removeChild(anchor);
  return true;
}
