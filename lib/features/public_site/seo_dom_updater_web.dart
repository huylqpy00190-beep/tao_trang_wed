import 'dart:js_interop';

@JS('document')
external _SeoDocument get _document;

@JS('window.location')
external _WindowLocation get _location;

extension type _WindowLocation._(JSObject _) implements JSObject {
  external String get hostname;
}

extension type _SeoDocument._(JSObject _) implements JSObject {
  external set title(String value);
  external _SeoElement? get head;
  external _SeoElement? querySelector(String selectors);
  external _SeoElement createElement(String tagName);
}

extension type _SeoElement._(JSObject _) implements JSObject {
  external void setAttribute(String qualifiedName, String value);
  external set textContent(String? value);
  external void appendChild(JSObject node);
}

void applySeoToDomImpl({
  required String title,
  required String description,
  required String canonicalUrl,
  required String ogImage,
  required String keywords,
  required bool noIndex,
  required String jsonLdString,
}) {
  if (title.isNotEmpty) {
    _document.title = title;
  }
  final head = _document.head;
  if (head == null) return;

  _upsertMeta(head, attrName: 'name', attrValue: 'description', content: description);
  _upsertMeta(
    head,
    attrName: 'name',
    attrValue: 'robots',
    content: noIndex ? 'noindex, nofollow' : 'index, follow',
  );
  if (keywords.isNotEmpty) {
    _upsertMeta(head, attrName: 'name', attrValue: 'keywords', content: keywords);
  }
  _upsertMeta(head, attrName: 'property', attrValue: 'og:type', content: 'website');
  _upsertMeta(head, attrName: 'property', attrValue: 'og:title', content: title);
  _upsertMeta(
    head,
    attrName: 'property',
    attrValue: 'og:description',
    content: description,
  );
  if (canonicalUrl.isNotEmpty) {
    _upsertMeta(
      head,
      attrName: 'property',
      attrValue: 'og:url',
      content: canonicalUrl,
    );
    _upsertCanonical(head, canonicalUrl);
  }
  if (ogImage.isNotEmpty) {
    _upsertMeta(
      head,
      attrName: 'property',
      attrValue: 'og:image',
      content: ogImage,
    );
  }
  if (jsonLdString.isNotEmpty) {
    _upsertJsonLd(head, jsonLdString);
  }
}

void _upsertMeta(
  _SeoElement head, {
  required String attrName,
  required String attrValue,
  required String content,
}) {
  final selector = 'meta[$attrName="$attrValue"]';
  var el = _document.querySelector(selector);
  if (el == null) {
    el = _document.createElement('meta')..setAttribute(attrName, attrValue);
    head.appendChild(el);
  }
  el.setAttribute('content', content);
}

void _upsertCanonical(_SeoElement head, String href) {
  var el = _document.querySelector('link[rel="canonical"]');
  if (el == null) {
    el = _document.createElement('link')..setAttribute('rel', 'canonical');
    head.appendChild(el);
  }
  el.setAttribute('href', href);
}

void _upsertJsonLd(_SeoElement head, String jsonLd) {
  var el = _document.querySelector('script#studio-seo-jsonld');
  if (el == null) {
    el = _document.createElement('script')
      ..setAttribute('id', 'studio-seo-jsonld')
      ..setAttribute('type', 'application/ld+json');
    head.appendChild(el);
  }
  el.textContent = jsonLd;
}

String currentBrowserHostImpl() => _location.hostname.trim().toLowerCase();
