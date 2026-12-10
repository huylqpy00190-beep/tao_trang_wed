import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../core/auth.dart';
import '../core/database.dart';

Future<HttpResponse> onRequest(RequestContext context) async {
  final connection = await Database.instance.connection;
  final auth = AuthService.fromEnvironment();
  return context
      .provide<Connection>(() => connection)
      .provide<AuthService>(() => auth)
      .next();
}
