import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

final themeModeProvider = NotifierProvider<ThemeModeController, ThemeMode>(
  ThemeModeController.new,
);

class ThemeModeController extends Notifier<ThemeMode> {
  static const _key = 'studio.theme_mode';
  static const _storage = FlutterSecureStorage();

  @override
  ThemeMode build() {
    _load();
    return ThemeMode.dark;
  }

  Future<void> _load() async {
    final value = await _storage.read(key: _key);
    state = value == 'light' ? ThemeMode.light : ThemeMode.dark;
  }

  Future<void> toggle() async {
    state = state == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
    await _storage.write(
      key: _key,
      value: state == ThemeMode.light ? 'light' : 'dark',
    );
  }
}

final localeProvider = NotifierProvider<LocaleController, Locale>(
  LocaleController.new,
);

class LocaleController extends Notifier<Locale> {
  static const _key = 'studio.locale';
  static const _storage = FlutterSecureStorage();

  @override
  Locale build() {
    _load();
    return const Locale('vi');
  }

  Future<void> _load() async {
    final value = await _storage.read(key: _key);
    if (value == 'en' || value == 'vi') state = Locale(value!);
  }

  Future<void> toggle() async {
    state = state.languageCode == 'vi'
        ? const Locale('en')
        : const Locale('vi');
    await _storage.write(key: _key, value: state.languageCode);
  }
}
