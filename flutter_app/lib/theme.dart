import 'dart:math' as math;
import 'package:flutter/material.dart';

class C {
  static const blue = Color(0xFF0A4DFF);
  static const blueDeep = Color(0xFF0A2BB0);
  static const blueDark = Color(0xFF10306E);
  static const blueLink = Color(0xFF5B8CFF);
  static const emerald = Color(0xFF00B67A);
  static const emeraldDark = Color(0xFF0B8A5C);
  static const emeraldNeon = Color(0xFF00FF9D);
  static const mint = Color(0xFF9FFFD8);
  static const ink = Color(0xFF0B0F17);
  static const inkSoft = Color(0xFF1A1F2E);
  static const bg = Color(0xFFFBFBFD);
  static const bgDark = Color(0xFF0A0D16);
  static const border = Color(0xFFEEF0F5);
  static const borderInput = Color(0xFFE6E9F0);
  static const muted = Color(0xFF9AA0B2);
  static const mutedDark = Color(0xFF6B7180);
  static const slate = Color(0xFF4A5468);
  static const faint = Color(0xFFC2C7D2);
  static const chipBg = Color(0xFFF1F3F8);
  static const amber = Color(0xFFE08A2B);
  static const gold = Color(0xFFFFB020);
  static const red = Color(0xFFFF4D6D);
  static const redSoft = Color(0xFFFF7A90);
  static const purple = Color(0xFF6C47B6);

  static const w06 = Color(0x0FFFFFFF); // white .06
  static const w10 = Color(0x1AFFFFFF);
  static const w55 = Color(0x8CFFFFFF);
}

/// Serif display text (Newsreader 500) — bundled in assets/fonts
TextStyle serif(double size, {Color color = C.ink, bool italic = false, double? height}) => TextStyle(
      fontFamily: 'Newsreader',
      fontSize: size,
      fontWeight: FontWeight.w500,
      fontStyle: italic ? FontStyle.italic : FontStyle.normal,
      color: color,
      height: height,
    );

/// Body text (Manrope) — bundled in assets/fonts
TextStyle sans(double size, {int w = 400, Color color = C.ink, double? height, double? ls}) => TextStyle(
      fontFamily: 'Manrope',
      fontSize: size,
      fontWeight: FontWeight.values[(w ~/ 100) - 1],
      color: color,
      height: height,
      letterSpacing: ls,
    );

/// ₹2.4 Cr / ₹98 L
String fmt(num n) {
  if (n >= 1e7) {
    final v = (n / 1e7 * 100).round() / 100;
    final s = v == v.roundToDouble() ? v.round().toString() : v.toString();
    return '₹$s Cr';
  }
  if (n >= 1e5) return '₹${(n / 1e5).round()} L';
  return '₹${fmtC(n)}';
}

/// Indian digit grouping: 1,89,00,000
String fmtC(num n) {
  final s = n.round().toString();
  if (s.length <= 3) return s;
  final last3 = s.substring(s.length - 3);
  var rest = s.substring(0, s.length - 3);
  final parts = <String>[];
  while (rest.length > 2) {
    parts.insert(0, rest.substring(rest.length - 2));
    rest = rest.substring(0, rest.length - 2);
  }
  if (rest.isNotEmpty) parts.insert(0, rest);
  return '${parts.join(',')},$last3';
}

double emiCalc(num p, double annual, int years) {
  final r = annual / 100 / 12;
  final n = years * 12;
  return p * r * math.pow(1 + r, n) / (math.pow(1 + r, n) - 1);
}

double loanFromEmi(num emi, double annual, int years) {
  final r = annual / 100 / 12;
  final n = years * 12;
  return emi * (math.pow(1 + r, n) - 1) / (r * math.pow(1 + r, n));
}

Color statusColor(String s) =>
    s == 'New launch' ? C.blue : s == 'Ready to move' ? C.emerald : C.amber;

Color statusBg(String s) => s == 'New launch'
    ? const Color(0x1A0A4DFF)
    : s == 'Ready to move'
        ? const Color(0x1F00B67A)
        : const Color(0x21E08A2B);
