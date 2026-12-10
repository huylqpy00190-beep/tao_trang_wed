import 'package:uuid/uuid.dart';

import 'site_resolver.dart';

const _uuid = Uuid();

class NormalizedBookingConfig {
  const NormalizedBookingConfig({
    required this.slotDurationMinutes,
    required this.maxConcurrentBookings,
    required this.openTime,
    required this.closeTime,
    required this.timezoneOffsetMinutes,
    required this.workingDays,
    required this.services,
  });

  final int slotDurationMinutes;
  final int maxConcurrentBookings;
  final String openTime;
  final String closeTime;
  final int timezoneOffsetMinutes;
  final List<int> workingDays;
  final List<Map<String, dynamic>> services;

  Map<String, dynamic> toJson() => <String, dynamic>{
        'slotDurationMinutes': slotDurationMinutes,
        'maxConcurrentBookings': maxConcurrentBookings,
        'openTime': openTime,
        'closeTime': closeTime,
        'timezoneOffsetMinutes': timezoneOffsetMinutes,
        'workingDays': workingDays,
        'services': services,
      };
}

abstract final class BookingConfigHelper {
  static NormalizedBookingConfig parse(Map<String, dynamic> siteSettings) {
    final raw = SiteResolver.decodeMap(siteSettings['bookingConfig']);
    final slotDuration =
        ((raw['slotDurationMinutes'] as num?)?.toInt() ?? 60).clamp(15, 240);
    final maxConcurrent =
        ((raw['maxConcurrentBookings'] as num?)?.toInt() ?? 1).clamp(1, 50);
    final openTime = _normalizeTime(raw['openTime']?.toString(), '08:30');
    final closeTime = _normalizeTime(raw['closeTime']?.toString(), '20:30');
    final tzOffset =
        ((raw['timezoneOffsetMinutes'] as num?)?.toInt() ?? 420).clamp(-720, 840);

    List<int> workingDays;
    if (raw['workingDays'] is List) {
      workingDays = (raw['workingDays'] as List<dynamic>)
          .map((e) => (e is num) ? e.toInt() : int.tryParse(e.toString()))
          .whereType<int>()
          .where((d) => d >= 0 && d <= 6)
          .toSet()
          .toList()
        ..sort();
    } else {
      workingDays = const [0, 1, 2, 3, 4, 5, 6];
    }

    final rawServices = SiteResolver.decodeMapList(raw['services']);
    final services = rawServices.isNotEmpty
        ? rawServices.map((item) {
            final name = item['name']?.toString().trim() ?? '';
            return <String, dynamic>{
              'id': (item['id']?.toString().trim().isNotEmpty ?? false)
                  ? item['id'].toString().trim()
                  : _uuid.v4(),
              'name': name.isEmpty ? 'Dịch vụ tư vấn' : name,
              'durationMinutes':
                  ((item['durationMinutes'] as num?)?.toInt() ?? slotDuration)
                      .clamp(15, 360),
              'priceMinor':
                  ((item['priceMinor'] as num?)?.toInt() ?? 0).clamp(0, 999999999),
              'description': item['description']?.toString().trim() ?? '',
            };
          }).toList()
        : <Map<String, dynamic>>[
            <String, dynamic>{
              'id': 'svc-consult',
              'name': 'Tư vấn giải pháp 1-1',
              'durationMinutes': 60,
              'priceMinor': 0,
              'description': 'Tư vấn trực tiếp hoặc online cùng chuyên gia.',
            },
            <String, dynamic>{
              'id': 'svc-table-standard',
              'name': 'Đặt bàn tiêu chuẩn',
              'durationMinutes': 90,
              'priceMinor': 0,
              'description': 'Giữ bàn khu vực sảnh chính cho 2-6 khách.',
            },
            <String, dynamic>{
              'id': 'svc-vip-room',
              'name': 'Phòng riêng / Gói VIP',
              'durationMinutes': 120,
              'priceMinor': 500000,
              'description': 'Không gian riêng tư phục vụ theo yêu cầu.',
            },
          ];

    return NormalizedBookingConfig(
      slotDurationMinutes: slotDuration,
      maxConcurrentBookings: maxConcurrent,
      openTime: openTime,
      closeTime: closeTime,
      timezoneOffsetMinutes: tzOffset,
      workingDays: workingDays,
      services: services,
    );
  }

  static int resolveDurationMinutes(
    NormalizedBookingConfig config,
    String? serviceName,
  ) {
    if (serviceName != null && serviceName.trim().isNotEmpty) {
      final needle = serviceName.trim().toLowerCase();
      for (final svc in config.services) {
        if (svc['name']?.toString().trim().toLowerCase() == needle ||
            svc['id']?.toString().trim().toLowerCase() == needle) {
          return (svc['durationMinutes'] as int?) ?? config.slotDurationMinutes;
        }
      }
    }
    return config.slotDurationMinutes;
  }

  static List<({DateTime startsAtUtc, DateTime endsAtUtc, String label})>
      generateSlotsForDate({
    required NormalizedBookingConfig config,
    required String dateYmd,
    required int durationMinutes,
  }) {
    final parts = dateYmd.split('-');
    if (parts.length != 3) return const [];
    final year = int.tryParse(parts[0]);
    final month = int.tryParse(parts[1]);
    final day = int.tryParse(parts[2]);
    if (year == null || month == null || day == null) return const [];

    final localMidnightAsUtc = DateTime.utc(year, month, day);
    final dowZeroSunday = localMidnightAsUtc.weekday % 7;
    if (!config.workingDays.contains(dowZeroSunday)) {
      return const [];
    }

    final openMins = _minutesSinceMidnight(config.openTime, 8 * 60 + 30);
    final closeMins = _minutesSinceMidnight(config.closeTime, 20 * 60 + 30);
    if (closeMins <= openMins) return const [];

    final step = config.slotDurationMinutes.clamp(15, 240);
    final dur = durationMinutes.clamp(15, 360);
    final offsetDuration = Duration(minutes: config.timezoneOffsetMinutes);

    final result = <({DateTime startsAtUtc, DateTime endsAtUtc, String label})>[];
    for (var startMin = openMins; startMin + dur <= closeMins; startMin += step) {
      final endMin = startMin + dur;
      final startsAtUtc = localMidnightAsUtc
          .add(Duration(minutes: startMin))
          .subtract(offsetDuration);
      final endsAtUtc = localMidnightAsUtc
          .add(Duration(minutes: endMin))
          .subtract(offsetDuration);
      final label = '${_formatHm(startMin)} - ${_formatHm(endMin)}';
      result.add((
        startsAtUtc: startsAtUtc,
        endsAtUtc: endsAtUtc,
        label: label,
      ));
    }
    return result;
  }

  /// Validates that [startsAtUtc]..[endsAtUtc] falls on an open working day,
  /// within configured [openTime]..[closeTime], and optionally not in the past.
  static String? validateBookingWindow({
    required NormalizedBookingConfig config,
    required DateTime startsAtUtc,
    required DateTime endsAtUtc,
    bool enforceFuture = true,
  }) {
    if (!endsAtUtc.isAfter(startsAtUtc)) {
      return 'Thời gian kết thúc phải lớn hơn thời gian bắt đầu.';
    }
    if (enforceFuture &&
        startsAtUtc.isBefore(
          DateTime.now().toUtc().subtract(const Duration(minutes: 2)),
        )) {
      return 'Không thể đặt lịch hẹn cho khung giờ đã qua.';
    }

    final offset = Duration(minutes: config.timezoneOffsetMinutes);
    final localStart = startsAtUtc.toUtc().add(offset);
    final localEnd = endsAtUtc.toUtc().add(offset);

    final dowZeroSunday = localStart.weekday % 7;
    if (!config.workingDays.contains(dowZeroSunday)) {
      return 'Cơ sở không nhận lịch hẹn vào ngày nghỉ đã chọn.';
    }

    final sameLocalDate = localStart.year == localEnd.year &&
        localStart.month == localEnd.month &&
        localStart.day == localEnd.day;
    final endsAtMidnightNextDay = !sameLocalDate &&
        localEnd.difference(DateTime.utc(localStart.year, localStart.month, localStart.day)).inMinutes <= 24 * 60 &&
        localEnd.hour == 0 &&
        localEnd.minute == 0;
    if (!sameLocalDate && !endsAtMidnightNextDay) {
      return 'Khung giờ đặt lịch không được vượt qua ngày hôm sau.';
    }

    final openMins = _minutesSinceMidnight(config.openTime, 8 * 60 + 30);
    final closeMins = _minutesSinceMidnight(config.closeTime, 20 * 60 + 30);
    final startMins = localStart.hour * 60 + localStart.minute;
    final endMins = endsAtMidnightNextDay
        ? 24 * 60
        : (localEnd.hour * 60 + localEnd.minute);

    if (startMins < openMins || endMins > closeMins) {
      return 'Khung giờ đã chọn nằm ngoài giờ phục vụ (${config.openTime} - ${config.closeTime}).';
    }
    return null;
  }

  static String _normalizeTime(String? raw, String fallback) {
    if (raw == null) return fallback;
    final match = RegExp(r'^(\d{1,2}):(\d{2})$').firstMatch(raw.trim());
    if (match == null) return fallback;
    final h = int.tryParse(match.group(1)!) ?? -1;
    final m = int.tryParse(match.group(2)!) ?? -1;
    if (h < 0 || h > 23 || m < 0 || m > 59) return fallback;
    return '${h.toString().padLeft(2, '0')}:${m.toString().padLeft(2, '0')}';
  }

  static int _minutesSinceMidnight(String hm, int fallback) {
    final parts = hm.split(':');
    if (parts.length != 2) return fallback;
    final h = int.tryParse(parts[0]);
    final m = int.tryParse(parts[1]);
    if (h == null || m == null) return fallback;
    return h * 60 + m;
  }

  static String _formatHm(int totalMinutes) {
    final h = (totalMinutes ~/ 60).clamp(0, 23).toString().padLeft(2, '0');
    final m = (totalMinutes % 60).clamp(0, 59).toString().padLeft(2, '0');
    return '$h:$m';
  }
}
