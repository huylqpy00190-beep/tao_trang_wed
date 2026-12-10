import 'package:flutter/material.dart';

import 'app_colors.dart';
import 'app_typography.dart';

abstract final class AppTheme {
  static ThemeData get dark {
    final scheme = ColorScheme.fromSeed(
      seedColor: AppColors.oceanTeal,
      brightness: Brightness.dark,
      surface: AppColors.oceanPanel,
      primary: AppColors.oceanTeal,
      secondary: AppColors.oceanMint,
      error: AppColors.danger,
    );
    return _build(scheme, dark: true);
  }

  static ThemeData get light {
    final scheme = ColorScheme.fromSeed(
      seedColor: const Color(0xFF087E79),
      brightness: Brightness.light,
      surface: AppColors.lightSurface,
      primary: const Color(0xFF087E79),
      secondary: const Color(0xFF2D8F9B),
    );
    return _build(scheme, dark: false);
  }

  static ThemeData _build(ColorScheme scheme, {required bool dark}) {
    final text = AppTypography.build(dark: dark);
    final outline = dark ? AppColors.oceanBorder : const Color(0xFFD8E2E7);
    return ThemeData(
      useMaterial3: true,
      colorScheme: scheme,
      scaffoldBackgroundColor: dark
          ? AppColors.oceanNavy
          : AppColors.lightBackground,
      textTheme: text,
      appBarTheme: AppBarTheme(
        backgroundColor: dark ? AppColors.oceanNavy : AppColors.lightSurface,
        foregroundColor: scheme.onSurface,
        elevation: 0,
        surfaceTintColor: Colors.transparent,
      ),
      cardTheme: CardThemeData(
        color: dark
            ? AppColors.oceanPanel.withValues(alpha: 0.88)
            : AppColors.lightSurface,
        elevation: dark ? 0 : 1,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(18),
          side: BorderSide(color: outline.withValues(alpha: dark ? 0.8 : 0.7)),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: dark
            ? AppColors.oceanRaised.withValues(alpha: 0.65)
            : const Color(0xFFF8FBFC),
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 15,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(13),
          borderSide: BorderSide(color: outline),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(13),
          borderSide: BorderSide(color: outline),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(13),
          borderSide: BorderSide(color: scheme.primary, width: 1.5),
        ),
      ),
      dividerTheme: DividerThemeData(
        color: outline.withValues(alpha: 0.7),
        thickness: 1,
      ),
      navigationRailTheme: NavigationRailThemeData(
        backgroundColor: dark ? AppColors.oceanNavy : AppColors.lightSurface,
        indicatorColor: scheme.primary.withValues(alpha: 0.17),
        selectedIconTheme: IconThemeData(color: scheme.primary),
        unselectedIconTheme: IconThemeData(
          color: scheme.onSurface.withValues(alpha: 0.62),
        ),
        labelType: NavigationRailLabelType.all,
      ),
      snackBarTheme: SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
    );
  }
}
