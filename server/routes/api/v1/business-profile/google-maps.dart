import 'dart:convert';
import 'dart:io';

import 'package:dart_frog/dart_frog.dart';
import 'package:http/http.dart' as http;

import '../../../../core/auth.dart';
import '../../../../core/http.dart';

Future<Response> onRequest(RequestContext context) async {
  if (context.request.method != HttpMethod.post)
    return errorResponse('method_not_allowed', 'POST required', 405);
  final error = await requireAuth(context);
  if (error != null) return error;
  final query = stringValue((await readJson(context))?['query']);
  final key = Platform.environment['GOOGLE_MAPS_API_KEY'];
  if (query == null || key == null || key.isEmpty) {
    return errorResponse(
        'maps_unavailable', 'Search text or Google Maps API key missing', 400);
  }
  final uri = Uri.https(
      'maps.googleapis.com', '/maps/api/place/findplacefromtext/json', {
    'input': query,
    'inputtype': 'textquery',
    'fields':
        'place_id,name,formatted_address,geometry,formatted_phone_number,website',
    'key': key,
  });
  final response = await http.get(uri).timeout(const Duration(seconds: 12));
  if (response.statusCode != 200)
    return errorResponse(
        'maps_provider_error', 'Google Maps request failed', 502);
  final payload = jsonDecode(response.body) as Map<String, dynamic>;
  return jsonResponse({'results': payload['candidates'] ?? []});
}
