import 'dart:io';

import 'package:postgres/postgres.dart';

class Database {
  Database._();

  static final Database instance = Database._();
  Connection? _connection;

  Future<Connection> get connection async {
    final existing = _connection;
    if (existing != null) return existing;
    final value = Platform.environment['DATABASE_URL'];
    if (value == null) throw StateError('DATABASE_URL is required');
    final uri = Uri.parse(value);
    final connection = await Connection.open(
      Endpoint(
        host: uri.host,
        port: uri.port == 0 ? 5432 : uri.port,
        database:
            uri.pathSegments.isEmpty ? 'postgres' : uri.pathSegments.first,
        username: uri.userInfo.split(':').first,
        password: uri.userInfo.contains(':')
            ? uri.userInfo.substring(uri.userInfo.indexOf(':') + 1)
            : '',
      ),
      settings: ConnectionSettings(
        sslMode: Platform.environment['DATABASE_SSL'] == 'true'
            ? SslMode.require
            : SslMode.disable,
      ),
    );
    _connection = connection;
    return connection;
  }
}
