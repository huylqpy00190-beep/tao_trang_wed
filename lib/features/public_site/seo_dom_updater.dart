import 'dart:convert';

import 'package:flutter/services.dart';

import 'seo_dom_updater_io.dart'
    if (dart.library.js_interop) 'seo_dom_updater_web.dart';

abstract final class SeoDomUpdater {
  static void apply({
    required String title,
    required String description,
    required String canonicalUrl,
    String ogImage = '',
    String keywords = '',
    bool noIndex = false,
    Map<String, dynamic> jsonLd = const <String, dynamic>{},
    int primaryArgb = 0xFF0D9488,
  }) {
    if (title.isNotEmpty) {
      SystemChrome.setApplicationSwitcherDescription(
        ApplicationSwitcherDescription(label: title, primaryColor: primaryArgb),
      );
    }
    applySeoToDomImpl(
      title: title,
      description: description,
      canonicalUrl: canonicalUrl,
      ogImage: ogImage,
      keywords: keywords,
      noIndex: noIndex,
      jsonLdString: jsonLd.isEmpty ? '' : jsonEncode(jsonLd),
    );
  }

  static String currentBrowserHost() => currentBrowserHostImpl();

  static bool isCustomOrSubdomainVisitorHost() {
    final host = currentBrowserHost();
    if (host.isEmpty || host == 'localhost' || host == '127.0.0.1') {
      return false;
    }
    const studioAdminHost = String.fromEnvironment(
      'STUDIO_ADMIN_HOST',
      defaultValue: '',
    );
    if (studioAdminHost.isNotEmpty && host == studioAdminHost.toLowerCase()) {
      return false;
    }
    return true;
  }
}
