import 'dart:convert';

import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../../core/auth.dart';
import '../../../../../core/http.dart';
import '../../../../../services/site_resolver.dart';

Future<Response> onRequest(RequestContext context, String categoryId) async {
  final error = await requireAuth(context);
  if (error != null) return error;
  if (!hasPermission(context, 'commerce.manage')) {
    return errorResponse(
      'forbidden',
      'commerce.manage permission required',
      403,
    );
  }
  final tenantId = authClaims(context)!['tid'] as String;
  final tenant = UuidValue.fromString(tenantId);
  final db = context.read<Connection>();
  final params = context.request.uri.queryParameters;

  if (context.request.method == HttpMethod.put) {
    final body = await readJson(context);
    final name = stringValue(body?['name']);
    if (name == null) {
      return errorResponse('invalid_input', 'Tên danh mục là bắt buộc.', 400);
    }
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: stringValue(body?['siteId']) ?? params['siteId'],
    );
    final categories = SiteResolver.decodeMapList(
      site.settings['shopCategories'],
    );
    final idx = categories.indexWhere(
      (cat) => cat['id']?.toString() == categoryId,
    );
    if (idx < 0) {
      return errorResponse('not_found', 'Không tìm thấy danh mục.', 404);
    }

    final updatedItem = <String, dynamic>{
      ...categories[idx],
      'name': name,
      'slug': SiteResolver.slugify(stringValue(body?['slug']) ?? name),
      'description': stringValue(body?['description']) ?? '',
    };
    categories[idx] = updatedItem;

    await db.runTx((tx) async {
      await SiteResolver.patchSettingsKey(
        tx,
        tenant: tenant,
        site: site.uuid,
        key: 'shopCategories',
        value: categories,
      );
      await tx.execute(
        Sql.named('''
          UPDATE products
          SET metadata = COALESCE(metadata, '{}'::jsonb) || @patch::jsonb,
              updated_at = now()
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND metadata->>'categoryId' = @catId
        '''),
        parameters: {
          'tenant': tenant,
          'site': site.uuid,
          'catId': categoryId,
          'patch': jsonEncode(<String, dynamic>{'categoryName': name}),
        },
      );
    });

    return jsonResponse({'saved': true, 'category': updatedItem});
  }

  if (context.request.method == HttpMethod.delete) {
    final site = await SiteResolver.resolve(
      db,
      tenantId: tenantId,
      requestedSiteId: params['siteId'],
    );
    final categories = SiteResolver.decodeMapList(
      site.settings['shopCategories'],
    );
    final next = categories
        .where((cat) => cat['id']?.toString() != categoryId)
        .toList();
    if (next.length == categories.length) {
      return errorResponse('not_found', 'Không tìm thấy danh mục.', 404);
    }

    await db.runTx((tx) async {
      await SiteResolver.patchSettingsKey(
        tx,
        tenant: tenant,
        site: site.uuid,
        key: 'shopCategories',
        value: next,
      );
      await tx.execute(
        Sql.named('''
          UPDATE products
          SET metadata = (COALESCE(metadata, '{}'::jsonb) - 'categoryId') - 'categoryName',
              updated_at = now()
          WHERE tenant_id = @tenant
            AND site_id = @site
            AND metadata->>'categoryId' = @catId
        '''),
        parameters: {
          'tenant': tenant,
          'site': site.uuid,
          'catId': categoryId,
        },
      );
    });

    return jsonResponse({'deleted': true, 'id': categoryId});
  }

  return errorResponse('method_not_allowed', 'PUT or DELETE required', 405);
}
