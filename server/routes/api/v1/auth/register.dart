import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post) {
    return errorResponse('method_not_allowed', 'POST required', 405);
  }
  final body = await readJson(context);
  final email = stringValue(body?['email'])?.toLowerCase();
  final password = stringValue(body?['password']);
  final name = stringValue(body?['businessName']);
  final ownerName = stringValue(body?['name']);
  if (email == null ||
      password == null ||
      name == null ||
      ownerName == null ||
      !email.contains('@') ||
      password.length < 12) {
    return errorResponse(
        'invalid_input',
        'Email, name, businessName and password of at least 12 characters are required',
        400);
  }
  final db = context.read<Connection>();
  final auth = context.read<AuthService>();
  final tenantId = const Uuid().v4();
  final userId = const Uuid().v4();
  final tenant = UuidValue.fromString(tenantId);
  final user = UuidValue.fromString(userId);
  try {
    await db.runTx((tx) async {
      await tx.execute(
          Sql.named(
              "INSERT INTO users(id,email,display_name,password_hash,status) VALUES(@id,@email,@name,@hash,'active')"),
          parameters: {
            'id': user,
            'email': email,
            'name': ownerName,
            'hash': auth.hashPassword(password)
          });
      final slug = 'workspace-${tenantId.replaceAll('-', '').substring(0, 12)}';
      await tx.execute(
          Sql.named(
              'INSERT INTO tenants(id,name,slug) VALUES(@id,@name,@slug)'),
          parameters: {'id': tenant, 'name': name, 'slug': slug});
      await tx.execute(
          Sql.named(
              "INSERT INTO tenant_members(tenant_id,user_id,status,joined_at) VALUES(@tenant,@user,'active',now())"),
          parameters: {'tenant': tenant, 'user': user});
      await tx.execute(
          Sql.named(
              "INSERT INTO roles(tenant_id,key,name,is_system) VALUES(@tenant,'admin','Quản trị viên',true),(@tenant,'owner','Chủ workspace',true)"),
          parameters: {'tenant': tenant});
      await tx.execute(
          Sql.named(
              "INSERT INTO member_roles(tenant_id,user_id,role_id) SELECT @tenant,@user,id FROM roles WHERE tenant_id=@tenant AND key='admin'"),
          parameters: {'tenant': tenant, 'user': user});
      await tx.execute(
          Sql.named(
              "INSERT INTO role_permissions(tenant_id,role_id,permission_id) SELECT @tenant,r.id,p.id FROM roles r CROSS JOIN permissions p WHERE r.tenant_id=@tenant AND r.key='admin'"),
          parameters: {'tenant': tenant});
      await tx.execute(
          Sql.named(
              "INSERT INTO business_profiles(tenant_id,display_name,industry) VALUES(@tenant,@name,'business')"),
          parameters: {'tenant': tenant, 'name': name});
      await tx.execute(
          Sql.named(
              "INSERT INTO sites(tenant_id,name,slug,environment) VALUES(@tenant,@name,'home','production')"),
          parameters: {'tenant': tenant, 'name': name});
      await tx.execute(
          Sql.named(
              "INSERT INTO pages(tenant_id,site_id,title,slug,is_home) SELECT @tenant,id,'Home','',true FROM sites WHERE tenant_id=@tenant AND slug='home'"),
          parameters: {'tenant': tenant});
    });
    final session =
        await auth.issueSession(db, userId: userId, tenantId: tenantId);
    return jsonResponse(
        {'userId': userId, 'tenantId': tenantId, 'session': session},
        statusCode: 201);
  } on Object {
    return errorResponse('registration_failed',
        'Unable to create account. Email may already be registered.', 409);
  }
}
