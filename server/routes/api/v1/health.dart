import 'package:dart_frog/dart_frog.dart';
import 'package:postgres/postgres.dart';

import '../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.get) {
    return errorResponse('method_not_allowed', 'GET required', 405);
  }
  final db = context.read<Connection>();
  try {
    await db.execute('SELECT 1');
    return jsonResponse({
      'status': 'ok',
      'database': 'connected',
      'timestamp': DateTime.now().toUtc().toIso8601String(),
    });
  } on Object {
    return errorResponse('db_unavailable', 'Database connection failed', 503);
  }
}
