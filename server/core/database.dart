import 'dart:io';

import 'package:postgres/postgres.dart';
import 'package:uuid/uuid.dart';

class Database {
  Database._();

  static final Database instance = Database._();

  late final int _poolSize =
      (int.tryParse(Platform.environment['DATABASE_POOL_SIZE'] ?? '') ?? 4)
          .clamp(1, 16);

  final Map<int, Connection> _pool = <int, Connection>{};
  final Map<int, Future<Connection>> _opening = <int, Future<Connection>>{};
  int _cursor = 0;

  Future<Connection> get connection async {
    final slot = _cursor++ % _poolSize;
    final existing = _pool[slot];
    if (existing != null && existing.isOpen) {
      return existing;
    }

    final inFlight = _opening[slot];
    if (inFlight != null) {
      return inFlight;
    }

    final future = _openNewConnection(slot);
    _opening[slot] = future;
    try {
      return await future;
    } finally {
      if (identical(_opening[slot], future)) {
        _opening.remove(slot);
      }
    }
  }

  Future<Connection> _openNewConnection(int slot) async {
    final previous = _pool.remove(slot);
    if (previous != null && previous.isOpen) {
      try {
        await previous.close();
      } on Object {
        // Ignore cleanup errors on stale socket.
      }
    }

    final value = Platform.environment['DATABASE_URL'];
    if (value == null || value.trim().isEmpty) {
      throw StateError('DATABASE_URL is required');
    }
    final uri = Uri.parse(value);
    final opened = await Connection.open(
      Endpoint(
        host: uri.host,
        port: uri.port == 0 ? 5432 : uri.port,
        database:
            uri.pathSegments.isEmpty ? 'postgres' : uri.pathSegments.first,
        username: uri.userInfo.split(':').first,
        password: uri.userInfo.contains(':')
            ? Uri.decodeComponent(
                uri.userInfo.substring(uri.userInfo.indexOf(':') + 1),
              )
            : '',
      ),
      settings: ConnectionSettings(
        sslMode: Platform.environment['DATABASE_SSL'] == 'true'
            ? SslMode.require
            : SslMode.disable,
        typeRegistry: TypeRegistry(
          encoders: [
            (TypedValue input, CodecContext context) {
              final value = input.value;
              if (value is UuidValue) {
                return EncodedValue.binary(
                  value.toBytes(),
                  typeOid: Type.uuid.oid,
                );
              }
              return null;
            },
          ],
        ),
      ),
    );
    _pool[slot] = opened;
    return opened;
  }
}
