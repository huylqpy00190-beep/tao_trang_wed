import 'package:flutter/foundation.dart';

@immutable
class PageVersionRecord {
  const PageVersionRecord({
    required this.id,
    required this.versionNumber,
    required this.state,
    required this.versionName,
    required this.note,
    required this.isNamed,
    required this.authorName,
    required this.sectionCount,
    required this.blockCount,
    this.restoredFromVersion,
    this.createdAt,
  });

  factory PageVersionRecord.fromJson(Map<String, dynamic> json) {
    final rawNum = json['versionNumber'] ?? json['version_number'];
    final versionNumber = (rawNum as num?)?.toInt() ?? 1;
    final state = json['state']?.toString() ?? 'draft';
    final name = json['versionName']?.toString().trim() ?? '';
    return PageVersionRecord(
      id: json['id']?.toString() ?? '',
      versionNumber: versionNumber,
      state: state,
      versionName: name.isNotEmpty
          ? name
          : (state == 'published'
              ? 'Bản xuất bản #$versionNumber'
              : 'Bản lưu tự động #$versionNumber'),
      note: json['note']?.toString() ?? '',
      isNamed: json['isNamed'] == true || state == 'published',
      authorName: json['authorName']?.toString() ?? 'Hệ thống',
      sectionCount: (json['sectionCount'] as num?)?.toInt() ?? 0,
      blockCount: (json['blockCount'] as num?)?.toInt() ?? 0,
      restoredFromVersion: (json['restoredFromVersion'] as num?)?.toInt(),
      createdAt: DateTime.tryParse(
        (json['createdAt'] ?? json['created_at'])?.toString() ?? '',
      ),
    );
  }

  final String id;
  final int versionNumber;
  final String state;
  final String versionName;
  final String note;
  final bool isNamed;
  final String authorName;
  final int sectionCount;
  final int blockCount;
  final int? restoredFromVersion;
  final DateTime? createdAt;

  bool get isPublishedSnapshot =>
      state == 'published' || state == 'archived';
}

@immutable
class PageMetaModel {
  const PageMetaModel({
    required this.id,
    required this.siteId,
    required this.title,
    required this.slug,
    required this.status,
    required this.isHome,
    required this.seoTitle,
    required this.seoDescription,
    this.canonicalUrl = '',
    this.ogImage = '',
    this.keywords = '',
    this.noIndex = false,
  });

  factory PageMetaModel.fromJson(Map<String, dynamic> json) {
    final seo = json['seo'] is Map
        ? Map<String, dynamic>.from(json['seo'] as Map)
        : const <String, dynamic>{};
    return PageMetaModel(
      id: json['id']?.toString() ?? '',
      siteId: json['siteId']?.toString() ?? '',
      title: json['title']?.toString() ?? '',
      slug: json['slug']?.toString() ?? '',
      status: json['status']?.toString() ?? 'draft',
      isHome: json['isHome'] == true,
      seoTitle: seo['title']?.toString() ?? '',
      seoDescription: seo['description']?.toString() ?? '',
      canonicalUrl: seo['canonicalUrl']?.toString() ?? '',
      ogImage: seo['ogImage']?.toString() ?? '',
      keywords: seo['keywords']?.toString() ?? '',
      noIndex: seo['noIndex'] == true,
    );
  }

  final String id;
  final String siteId;
  final String title;
  final String slug;
  final String status;
  final bool isHome;
  final String seoTitle;
  final String seoDescription;
  final String canonicalUrl;
  final String ogImage;
  final String keywords;
  final bool noIndex;
}

@immutable
class PreflightCheckModel {
  const PreflightCheckModel({
    required this.id,
    required this.category,
    required this.title,
    required this.severity,
    required this.message,
    this.pageId,
    this.pageTitle,
  });

  factory PreflightCheckModel.fromJson(Map<String, dynamic> json) =>
      PreflightCheckModel(
        id: json['id']?.toString() ?? '',
        category: json['category']?.toString() ?? 'general',
        title: json['title']?.toString() ?? '',
        severity: json['severity']?.toString() ?? 'passed',
        message: json['message']?.toString() ?? '',
        pageId: json['pageId']?.toString(),
        pageTitle: json['pageTitle']?.toString(),
      );

  final String id;
  final String category;
  final String title;
  final String severity; // 'passed' | 'warning' | 'error'
  final String message;
  final String? pageId;
  final String? pageTitle;
}

@immutable
class PreflightReportModel {
  const PreflightReportModel({
    required this.siteId,
    required this.siteName,
    required this.siteSlug,
    required this.siteStatus,
    required this.pageCount,
    required this.readyToPublish,
    required this.errorCount,
    required this.warningCount,
    required this.passedCount,
    required this.checks,
    this.homePageId,
    this.lastPublishedAt,
  });

  factory PreflightReportModel.fromJson(Map<String, dynamic> json) {
    final rawChecks = json['checks'] as List<dynamic>? ?? const [];
    return PreflightReportModel(
      siteId: json['siteId']?.toString() ?? '',
      siteName: json['siteName']?.toString() ?? 'Website',
      siteSlug: json['siteSlug']?.toString() ?? '',
      siteStatus: json['siteStatus']?.toString() ?? 'draft',
      pageCount: (json['pageCount'] as num?)?.toInt() ?? 0,
      readyToPublish: json['readyToPublish'] == true,
      errorCount: (json['errorCount'] as num?)?.toInt() ?? 0,
      warningCount: (json['warningCount'] as num?)?.toInt() ?? 0,
      passedCount: (json['passedCount'] as num?)?.toInt() ?? 0,
      homePageId: json['homePageId']?.toString(),
      lastPublishedAt: DateTime.tryParse(
        json['lastPublishedAt']?.toString() ?? '',
      ),
      checks: rawChecks
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (item) => PreflightCheckModel.fromJson(
              Map<String, dynamic>.from(item),
            ),
          )
          .toList(),
    );
  }

  final String siteId;
  final String siteName;
  final String siteSlug;
  final String siteStatus;
  final int pageCount;
  final bool readyToPublish;
  final int errorCount;
  final int warningCount;
  final int passedCount;
  final String? homePageId;
  final DateTime? lastPublishedAt;
  final List<PreflightCheckModel> checks;
}

@immutable
class PublishHistoryRecord {
  const PublishHistoryRecord({
    required this.id,
    required this.status,
    required this.message,
    required this.actorName,
    this.versionNumber,
    this.createdAt,
  });

  factory PublishHistoryRecord.fromJson(Map<String, dynamic> json) =>
      PublishHistoryRecord(
        id: json['id']?.toString() ?? '',
        status: json['status']?.toString() ?? 'succeeded',
        message: json['message']?.toString() ?? '',
        actorName: json['actorName']?.toString() ?? 'Hệ thống',
        versionNumber: (json['versionNumber'] as num?)?.toInt(),
        createdAt: DateTime.tryParse(json['createdAt']?.toString() ?? ''),
      );

  final String id;
  final String status;
  final String message;
  final String actorName;
  final int? versionNumber;
  final DateTime? createdAt;
}

@immutable
class PublishResultModel {
  const PublishResultModel({
    required this.siteId,
    required this.siteName,
    required this.siteSlug,
    required this.publishedPageCount,
    required this.publicPath,
    required this.subdomainUrl,
    this.customDomainUrl,
    this.publishedAt,
  });

  factory PublishResultModel.fromJson(Map<String, dynamic> json) =>
      PublishResultModel(
        siteId: json['siteId']?.toString() ?? '',
        siteName: json['siteName']?.toString() ?? 'Website',
        siteSlug: json['siteSlug']?.toString() ?? '',
        publishedPageCount:
            (json['publishedPageCount'] as num?)?.toInt() ?? 1,
        publicPath: json['publicPath']?.toString() ?? '/',
        subdomainUrl: json['subdomainUrl']?.toString() ?? '',
        customDomainUrl: json['customDomainUrl']?.toString(),
        publishedAt: DateTime.tryParse(json['publishedAt']?.toString() ?? ''),
      );

  final String siteId;
  final String siteName;
  final String siteSlug;
  final int publishedPageCount;
  final String publicPath;
  final String subdomainUrl;
  final String? customDomainUrl;
  final DateTime? publishedAt;
}

@immutable
class DnsRecordModel {
  const DnsRecordModel({
    required this.type,
    required this.name,
    required this.value,
    required this.ttl,
  });

  factory DnsRecordModel.fromJson(Map<String, dynamic> json) => DnsRecordModel(
        type: json['type']?.toString() ?? 'CNAME',
        name: json['name']?.toString() ?? '@',
        value: json['value']?.toString() ?? '',
        ttl: (json['ttl'] as num?)?.toInt() ?? 3600,
      );

  final String type;
  final String name;
  final String value;
  final int ttl;
}

@immutable
class CustomDomainModel {
  const CustomDomainModel({
    required this.id,
    required this.hostname,
    required this.isPrimary,
    required this.verificationStatus,
    required this.sslStatus,
    required this.status,
    required this.dnsRecords,
    this.createdAt,
  });

  factory CustomDomainModel.fromJson(Map<String, dynamic> json) {
    final rawRecords = json['dnsRecords'] as List<dynamic>? ?? const [];
    return CustomDomainModel(
      id: json['id']?.toString() ?? '',
      hostname: json['hostname']?.toString() ?? '',
      isPrimary: json['isPrimary'] == true,
      verificationStatus:
          json['verificationStatus']?.toString() ?? 'pending',
      sslStatus: json['sslStatus']?.toString() ?? 'provisioning',
      status: json['status']?.toString() ?? 'active',
      createdAt: DateTime.tryParse(json['createdAt']?.toString() ?? ''),
      dnsRecords: rawRecords
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (r) => DnsRecordModel.fromJson(Map<String, dynamic>.from(r)),
          )
          .toList(),
    );
  }

  final String id;
  final String hostname;
  final bool isPrimary;
  final String verificationStatus;
  final String sslStatus;
  final String status;
  final DateTime? createdAt;
  final List<DnsRecordModel> dnsRecords;
}

@immutable
class SiteDomainsConfigModel {
  const SiteDomainsConfigModel({
    required this.siteId,
    required this.siteStatus,
    required this.subdomainSlug,
    required this.baseDomain,
    required this.subdomainHost,
    required this.subdomainUrl,
    required this.publicPath,
    required this.subdomainSslStatus,
    required this.edgeIp,
    required this.domains,
  });

  factory SiteDomainsConfigModel.fromJson(Map<String, dynamic> json) {
    final rawDomains = json['domains'] as List<dynamic>? ?? const [];
    return SiteDomainsConfigModel(
      siteId: json['siteId']?.toString() ?? '',
      siteStatus: json['siteStatus']?.toString() ?? 'draft',
      subdomainSlug: json['subdomainSlug']?.toString() ?? '',
      baseDomain: json['baseDomain']?.toString() ?? 'studiosandbox.site',
      subdomainHost: json['subdomainHost']?.toString() ?? '',
      subdomainUrl: json['subdomainUrl']?.toString() ?? '',
      publicPath: json['publicPath']?.toString() ?? '',
      subdomainSslStatus:
          json['subdomainSslStatus']?.toString() ?? 'active',
      edgeIp: json['edgeIp']?.toString() ?? '203.0.113.50',
      domains: rawDomains
          .whereType<Map<dynamic, dynamic>>()
          .map(
            (d) => CustomDomainModel.fromJson(Map<String, dynamic>.from(d)),
          )
          .toList(),
    );
  }

  final String siteId;
  final String siteStatus;
  final String subdomainSlug;
  final String baseDomain;
  final String subdomainHost;
  final String subdomainUrl;
  final String publicPath;
  final String subdomainSslStatus;
  final String edgeIp;
  final List<CustomDomainModel> domains;
}
