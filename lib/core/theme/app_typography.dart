import 'package:flutter/material.dart';

abstract final class AppTypography {
  static const family = 'Inter';

  static TextTheme build({required bool dark}) {
    final color = dark ? const Color(0xFFEAF4F7) : const Color(0xFF172B3A);
    return TextTheme(
      displaySmall: TextStyle(
        fontSize: 36,
        height: 1.15,
        fontWeight: FontWeight.w700,
        letterSpacing: -1.1,
        color: color,
      ),
      headlineMedium: TextStyle(
        fontSize: 26,
        height: 1.25,
        fontWeight: FontWeight.w700,
        letterSpacing: -0.5,
        color: color,
      ),
      titleLarge: TextStyle(
        fontSize: 20,
        height: 1.35,
        fontWeight: FontWeight.w600,
        color: color,
      ),
      titleMedium: TextStyle(
        fontSize: 16,
        height: 1.4,
        fontWeight: FontWeight.w600,
        color: color,
      ),
      bodyLarge: TextStyle(fontSize: 15, height: 1.55, color: color),
      bodyMedium: TextStyle(fontSize: 14, height: 1.5, color: color),
      bodySmall: TextStyle(
        fontSize: 12,
        height: 1.45,
        color: color.withValues(alpha: 0.7),
      ),
      labelLarge: TextStyle(
        fontSize: 14,
        fontWeight: FontWeight.w600,
        color: color,
      ),
    );
  }
}
