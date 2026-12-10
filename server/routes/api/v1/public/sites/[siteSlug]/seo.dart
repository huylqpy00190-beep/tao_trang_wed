import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../../../../core/http.dart';
import '../../../../../../services/public_site_lookup.dart';
import '../../../../../../services/site_resolver.dart';

const _htmlEscaper = HtmlEscape();

Future<Response> onRequest(RequestContext context, String siteSlug) async {
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }

  final db = context.read<Connection>();
  final site = await PublicSiteLookup.resolveBySlug(db, siteSlug);
  if (site == null) {
    return Response(
      statusCode: 404,
      body: '<!doctype html><html lang="vi"><head><meta charset="utf-8">'
          '<title>404 - Website chưa xuất bản</title></head>'
          '<body><h1>404 - Website chưa được xuất bản</h1></body></html>',
      headers: const {'content-type': 'text/html; charset=utf-8'},
    );
  }

  final params = context.request.uri.queryParameters;
  final format = stringValue(params['format'])?.toLowerCase();

  if (format == 'sitemap') {
    final payload = await PublicSiteLookup.buildPublicPagePayload(
      db,
      site: site,
    );
    final pages = payload == null
        ? const <Map<String, dynamic>>[]
        : SiteResolver.decodeMapList(payload['pages']);
    final lastMod = site.publishedSnapshot['publishedAt']?.toString() ??
        DateTime.now().toUtc().toIso8601String();
    final urlsXml = StringBuffer();
    for (final p in pages) {
      final isHome = p['isHome'] == true;
      final slug = p['slug']?.toString() ?? '';
      final loc = (isHome || slug.isEmpty)
          ? site.canonicalBaseUrl
          : '${site.canonicalBaseUrl}/$slug';
      final priority = isHome ? '1.0' : '0.8';
      urlsXml
        ..writeln('  <url>')
        ..writeln('    <loc>${_htmlEscaper.convert(loc)}</loc>')
        ..writeln('    <lastmod>${_htmlEscaper.convert(lastMod)}</lastmod>')
        ..writeln('    <priority>$priority</priority>')
        ..writeln('  </url>');
    }
    final xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        '$urlsXml'
        '</urlset>';
    return Response(
      body: xml,
      headers: const {
        'content-type': 'application/xml; charset=utf-8',
        'cache-control': 'public, max-age=300',
      },
    );
  }

  final pageSlug = stringValue(params['pageSlug']);
  final payload = await PublicSiteLookup.buildPublicPagePayload(
    db,
    site: site,
    requestedPageSlug: pageSlug,
  );
  if (payload == null) {
    return Response(
      statusCode: 404,
      body: '<!doctype html><html lang="vi"><head><meta charset="utf-8">'
          '<title>404 - Không tìm thấy trang</title></head>'
          '<body><h1>404 - Trang không tồn tại</h1></body></html>',
      headers: const {'content-type': 'text/html; charset=utf-8'},
    );
  }

  final seo = SiteResolver.decodeMap(payload['seo']);
  final jsonLd = SiteResolver.decodeMap(payload['jsonLd']);
  final currentPage = SiteResolver.decodeMap(payload['currentPage']);
  final doc = SiteResolver.decodeMap(currentPage['document']);
  final settings = SiteResolver.decodeMap(payload['settings']);
  final footer = SiteResolver.decodeMap(settings['footer']);
  final pages = SiteResolver.decodeMapList(payload['pages']);

  final title = _htmlEscaper.convert(seo['title']?.toString() ?? site.name);
  final description =
      _htmlEscaper.convert(seo['description']?.toString() ?? '');
  final canonicalUrl =
      _htmlEscaper.convert(seo['canonicalUrl']?.toString() ?? '');
  final keywords = _htmlEscaper.convert(seo['keywords']?.toString() ?? '');
  final ogImage = _htmlEscaper.convert(seo['ogImage']?.toString() ?? '');
  final robots = seo['noIndex'] == true ? 'noindex, nofollow' : 'index, follow';

  final spaTarget = (pageSlug == null || pageSlug.isEmpty)
      ? '/s/${site.slug}'
      : '/s/${site.slug}/$pageSlug';

  final semanticSectionsHtml = _renderSemanticBlocksHtml(doc);
  final navLinksHtml = pages.map((p) {
    final pTitle = _htmlEscaper.convert(p['title']?.toString() ?? 'Trang');
    final pSlug = p['slug']?.toString() ?? '';
    final isHome = p['isHome'] == true;
    final href =
        (isHome || pSlug.isEmpty) ? '/s/${site.slug}' : '/s/${site.slug}/$pSlug';
    return '<li><a href="${_htmlEscaper.convert(href)}">$pTitle</a></li>';
  }).join();

  final html = '''<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$title</title>
  <meta name="description" content="$description">
  ${keywords.isNotEmpty ? '<meta name="keywords" content="$keywords">' : ''}
  <meta name="robots" content="$robots">
  <link rel="canonical" href="$canonicalUrl">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${_htmlEscaper.convert(site.name)}">
  <meta property="og:title" content="$title">
  <meta property="og:description" content="$description">
  <meta property="og:url" content="$canonicalUrl">
  ${ogImage.isNotEmpty ? '<meta property="og:image" content="$ogImage">' : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="$title">
  <meta name="twitter:description" content="$description">
  <script type="application/ld+json">${jsonEncode(jsonLd)}</script>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 960px; margin: 0 auto; padding: 24px; line-height: 1.6; color: #0f172a; }
    header nav ul { display: flex; gap: 16px; list-style: none; padding: 0; flex-wrap: wrap; }
    section { margin: 32px 0; padding-bottom: 24px; border-bottom: 1px solid #e2e8f0; }
    .cta-banner { display: inline-block; padding: 10px 18px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600; }
    footer { margin-top: 48px; font-size: 14px; color: #475569; }
  </style>
</head>
<body>
  <header>
    <h1>$title</h1>
    <nav aria-label="Điều hướng chính"><ul>$navLinksHtml</ul></nav>
    <p><a class="cta-banner" href="${_htmlEscaper.convert(spaTarget)}">Mở giao diện tương tác đầy đủ</a></p>
  </header>
  <main>
    $semanticSectionsHtml
  </main>
  <footer>
    <p><strong>${_htmlEscaper.convert(footer['companyName']?.toString() ?? site.name)}</strong></p>
    <p>${_htmlEscaper.convert(footer['address']?.toString() ?? '')} | ${_htmlEscaper.convert(footer['phone']?.toString() ?? '')} | ${_htmlEscaper.convert(footer['email']?.toString() ?? '')}</p>
    <p>${_htmlEscaper.convert(footer['copyrightText']?.toString() ?? '')}</p>
  </footer>
</body>
</html>''';

  return Response(
    body: html,
    headers: const {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=120',
    },
  );
}

String _renderSemanticBlocksHtml(Map<String, dynamic> document) {
  final sections = SiteResolver.decodeMapList(document['sections']);
  final buf = StringBuffer();
  for (final sec in sections) {
    if (sec['visible'] == false) continue;
    final blocks = SiteResolver.decodeMapList(sec['blocks']);
    if (blocks.isEmpty) continue;
    buf.writeln('<section>');
    for (final blk in blocks) {
      if (blk['visible'] == false) continue;
      final props = SiteResolver.decodeMap(blk['props']);
      final heading =
          props['title']?.toString() ?? props['headline']?.toString() ?? '';
      final sub = props['subtitle']?.toString() ??
          props['description']?.toString() ??
          props['body']?.toString() ??
          props['text']?.toString() ??
          '';
      final img = props['imageUrl']?.toString() ??
          props['backgroundImageUrl']?.toString() ??
          '';
      buf.writeln('<article>');
      if (heading.isNotEmpty) {
        buf.writeln('  <h2>${_htmlEscaper.convert(heading)}</h2>');
      }
      if (sub.isNotEmpty) {
        buf.writeln('  <p>${_htmlEscaper.convert(sub)}</p>');
      }
      if (img.isNotEmpty) {
        buf.writeln(
          '  <img src="${_htmlEscaper.convert(img)}" alt="${_htmlEscaper.convert(heading)}" loading="lazy" style="max-width:100%;height:auto;">',
        );
      }
      buf.writeln('</article>');
    }
    buf.writeln('</section>');
  }
  return buf.toString();
}
