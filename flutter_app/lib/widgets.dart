import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'data.dart';
import 'state.dart';
import 'theme.dart';

/// Placeholder "property photo": 160° three-stop linear gradient with a
/// radial white sheen at the top right — the prototype's signature fill.
class GradBox extends StatelessWidget {
  final List<int> grad;
  final double? height, width;
  final BorderRadius? radius;
  final Widget? child;
  const GradBox(this.grad, {super.key, this.height, this.width, this.radius, this.child});

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: radius ?? BorderRadius.zero,
      child: Container(
        height: height,
        width: width,
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: const Alignment(0.28, 1),
            colors: grad.map((c) => Color(c)).toList(),
          ),
        ),
        child: Stack(fit: StackFit.expand, children: [
          const DecoratedBox(
            decoration: BoxDecoration(
              gradient: RadialGradient(
                center: Alignment(0.5, -0.76),
                radius: 1.1,
                colors: [Color(0x4DFFFFFF), Color(0x00FFFFFF)],
                stops: [0, 0.48],
              ),
            ),
          ),
          if (child != null) child!,
        ]),
      ),
    );
  }
}

class ReraBadge extends StatelessWidget {
  final String label;
  final bool small;
  const ReraBadge({super.key, this.label = 'RERA Verified', this.small = false});

  @override
  Widget build(BuildContext context) => Container(
        padding: EdgeInsets.symmetric(horizontal: small ? 7 : 9, vertical: small ? 3 : 5),
        decoration: BoxDecoration(color: const Color(0xEBFFFFFF), borderRadius: BorderRadius.circular(20)),
        child: Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(Icons.star_rounded, size: small ? 11 : 13, color: C.emerald),
          SizedBox(width: small ? 3 : 5),
          Text(label, style: sans(small ? 8.5 : 10, w: 800, color: C.emeraldDark)),
        ]),
      );
}

class HeartBtn extends StatelessWidget {
  final String pid;
  final double size;
  const HeartBtn(this.pid, {super.key, this.size = 32});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final saved = app.savedIds.contains(pid);
    return GestureDetector(
      onTap: () => app.toggleSave(pid),
      child: Container(
        width: size,
        height: size,
        decoration: BoxDecoration(color: const Color(0xEBFFFFFF), borderRadius: BorderRadius.circular(10)),
        child: Icon(saved ? Icons.favorite_rounded : Icons.favorite_outline_rounded,
            size: size * .55, color: saved ? C.red : C.muted),
      ),
    );
  }
}

class ProgressBarX extends StatelessWidget {
  final double pct, height;
  final Color track;
  const ProgressBarX(this.pct, {super.key, this.height = 7, this.track = C.border});

  @override
  Widget build(BuildContext context) => ClipRRect(
        borderRadius: BorderRadius.circular(height),
        child: SizedBox(
          height: height,
          child: Stack(children: [
            Container(color: track),
            FractionallySizedBox(
              widthFactor: (pct / 100).clamp(0, 1),
              child: Container(
                decoration: BoxDecoration(
                  gradient: const LinearGradient(colors: [C.blue, C.emerald]),
                  borderRadius: BorderRadius.circular(height),
                ),
              ),
            ),
          ]),
        ),
      );
}

class SectionHeader extends StatelessWidget {
  final String title;
  final String? sub, action;
  final VoidCallback? onAction;
  const SectionHeader(this.title, {super.key, this.sub, this.action, this.onAction});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.fromLTRB(22, 24, 22, 12),
        child: Row(children: [
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(title, style: serif(20)),
              if (sub != null) Text(sub!, style: sans(12, color: C.muted)),
            ]),
          ),
          if (action != null)
            GestureDetector(onTap: onAction, child: Text(action!, style: sans(12.5, w: 700, color: C.blue))),
        ]),
      );
}

class PrimaryButton extends StatelessWidget {
  final String label;
  final VoidCallback? onTap;
  final Color color;
  final IconData? icon;
  final double height;
  const PrimaryButton(this.label, {super.key, this.onTap, this.color = C.blue, this.icon, this.height = 56});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: onTap,
        child: Container(
          height: height,
          decoration: BoxDecoration(
            color: onTap == null ? const Color(0xFFB9C2D8) : color,
            borderRadius: BorderRadius.circular(16),
            boxShadow: onTap == null
                ? null
                : [BoxShadow(color: color.withValues(alpha: .4), blurRadius: 18, offset: const Offset(0, 12))],
          ),
          child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
            Text(label, style: sans(15.5, w: 800, color: Colors.white)),
            if (icon != null) ...[const SizedBox(width: 8), Icon(icon, size: 19, color: Colors.white)],
          ]),
        ),
      );
}

class CardBox extends StatelessWidget {
  final Widget child;
  final EdgeInsets padding;
  final double radius;
  const CardBox({super.key, required this.child, this.padding = const EdgeInsets.all(14), this.radius = 16});

  @override
  Widget build(BuildContext context) => Container(
        padding: padding,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(radius),
          border: Border.all(color: C.border),
        ),
        child: child,
      );
}

/// Dark-dashboard glass card
class GlassBox extends StatelessWidget {
  final Widget child;
  final EdgeInsets padding;
  final double radius;
  const GlassBox({super.key, required this.child, this.padding = const EdgeInsets.all(15), this.radius = 16});

  @override
  Widget build(BuildContext context) => Container(
        padding: padding,
        decoration: BoxDecoration(
          color: C.w06,
          borderRadius: BorderRadius.circular(radius),
          border: Border.all(color: const Color(0x14FFFFFF)),
        ),
        child: child,
      );
}

class Chip2 extends StatelessWidget {
  final String label;
  final bool sel;
  final VoidCallback onTap;
  final bool dark;
  const Chip2(this.label, this.sel, this.onTap, {super.key, this.dark = false});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
          decoration: BoxDecoration(
            color: sel ? (dark ? C.blue : C.ink) : (dark ? C.w06 : Colors.white),
            borderRadius: BorderRadius.circular(dark ? 12 : 30),
            border: Border.all(color: sel ? (dark ? C.blue : C.ink) : (dark ? C.w10 : C.borderInput)),
          ),
          child: Text(label,
              style: sans(12.5, w: 700, color: sel ? Colors.white : (dark ? const Color(0xBFFFFFFF) : C.slate))),
        ),
      );
}

/// Numbered stepper header used by booking + upload flows.
class StepDots extends StatelessWidget {
  final int step, count;
  final bool dark;
  const StepDots(this.step, this.count, {super.key, this.dark = false});

  @override
  Widget build(BuildContext context) => Row(
        children: [
          for (var i = 0; i < count; i++) ...[
            Container(
              width: 28,
              height: 28,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: i < step ? C.emerald : i == step ? C.blue : (dark ? const Color(0x14FFFFFF) : Colors.white),
                border: i > step && !dark ? Border.all(color: const Color(0xFFE0E4EE), width: 1.5) : null,
              ),
              child: Center(
                child: i < step
                    ? const Icon(Icons.check_rounded, size: 15, color: Colors.white)
                    : Text('${i + 1}',
                        style: sans(12, w: 800, color: i == step ? Colors.white : (dark ? const Color(0x73FFFFFF) : C.muted))),
              ),
            ),
            if (i < count - 1)
              Expanded(
                child: Container(
                  height: 2.5,
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  decoration: BoxDecoration(
                    color: i < step ? C.emerald : (dark ? const Color(0x1AFFFFFF) : C.borderInput),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
          ],
        ],
      );
}

class BackBtn extends StatelessWidget {
  final bool dark;
  final VoidCallback? onTap;
  const BackBtn({super.key, this.dark = false, this.onTap});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: onTap ?? () => Navigator.of(context).maybePop(),
        child: Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            color: dark ? const Color(0x12FFFFFF) : Colors.white,
            borderRadius: BorderRadius.circular(12),
            border: dark ? null : Border.all(color: C.borderInput),
          ),
          child: Icon(Icons.arrow_back_ios_new_rounded, size: 17, color: dark ? Colors.white : C.ink),
        ),
      );
}

// ---------- property cards ----------

void openDetail(BuildContext context, String id) {
  context.read<AppState>().openDetail(id);
  Navigator.of(context).pushNamed('/property');
}

class LaunchCard extends StatelessWidget {
  final Project p;
  const LaunchCard(this.p, {super.key});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: () => openDetail(context, p.id),
        child: Container(
          width: 262,
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(22),
            border: Border.all(color: C.border),
            boxShadow: const [BoxShadow(color: Color(0x2E0A1E50), blurRadius: 20, offset: Offset(0, 10))],
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            GradBox(
              p.grad,
              height: 172,
              radius: const BorderRadius.vertical(top: Radius.circular(21)),
              child: Stack(children: [
                const Positioned(top: 12, left: 12, child: ReraBadge()),
                Positioned(top: 11, right: 11, child: HeartBtn(p.id)),
                Positioned(
                  bottom: 11,
                  left: 12,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    decoration: BoxDecoration(color: const Color(0x9E0B0F17), borderRadius: BorderRadius.circular(9)),
                    child: Row(children: [
                      Text(fmt(p.price), style: sans(11, w: 800, color: Colors.white)),
                      Text(' onward', style: sans(11, w: 500, color: const Color(0xB3FFFFFF))),
                    ]),
                  ),
                ),
              ]),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 13, 14, 15),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(p.name, style: sans(15, w: 800)),
                  Row(children: [
                    const Icon(Icons.star_rounded, size: 14, color: C.gold),
                    const SizedBox(width: 3),
                    Text('${p.rating}', style: sans(11, w: 700)),
                  ]),
                ]),
                const SizedBox(height: 4),
                Row(children: [
                  const Icon(Icons.place_outlined, size: 13, color: C.muted),
                  const SizedBox(width: 4),
                  Text('${p.area}, ${p.city}', style: sans(12, color: C.muted)),
                ]),
                const SizedBox(height: 11),
                Row(children: [
                  _pill(p.bhk, C.chipBg, C.slate),
                  const SizedBox(width: 6),
                  _pill('${p.roi}% ROI', const Color(0x120A4DFF), C.blue),
                ]),
              ]),
            ),
          ]),
        ),
      );

  Widget _pill(String t, Color bg, Color fg) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
        decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(8)),
        child: Text(t, style: sans(10.5, w: 700, color: fg)),
      );
}

class RowCard extends StatelessWidget {
  final Project p;
  const RowCard(this.p, {super.key});

  @override
  Widget build(BuildContext context) {
    final app = context.watch<AppState>();
    final saved = app.savedIds.contains(p.id);
    return GestureDetector(
      onTap: () => openDetail(context, p.id),
      child: CardBox(
        padding: const EdgeInsets.all(11),
        radius: 20,
        child: Row(children: [
          GradBox(
            p.grad,
            width: 104,
            height: 104,
            radius: BorderRadius.circular(15),
            child: Stack(children: [
              Positioned(
                bottom: 7,
                left: 7,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                  decoration: BoxDecoration(color: const Color(0xEB00B67A), borderRadius: BorderRadius.circular(7)),
                  child: Text('Ready', style: sans(9, w: 800, color: Colors.white)),
                ),
              ),
            ]),
          ),
          const SizedBox(width: 13),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(p.name, style: sans(15, w: 800)),
                GestureDetector(
                  onTap: () => app.toggleSave(p.id),
                  child: Icon(saved ? Icons.favorite_rounded : Icons.favorite_outline_rounded,
                      size: 17, color: saved ? C.red : C.muted),
                ),
              ]),
              const SizedBox(height: 3),
              Text('${p.area}, ${p.city}', style: sans(11.5, color: C.muted)),
              const SizedBox(height: 6),
              Row(children: [
                const Icon(Icons.star_rounded, size: 13, color: C.emerald),
                const SizedBox(width: 4),
                Text(p.builder, style: sans(11, w: 700, color: C.emeraldDark)),
              ]),
              const SizedBox(height: 9),
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(fmt(p.price), style: sans(15, w: 800)),
                Text(p.bhk, style: sans(11, w: 700, color: C.blue)),
              ]),
            ]),
          ),
        ]),
      ),
    );
  }
}

class ProgressCard extends StatelessWidget {
  final Project p;
  const ProgressCard(this.p, {super.key});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: () => openDetail(context, p.id),
        child: CardBox(
          padding: const EdgeInsets.all(13),
          radius: 20,
          child: Row(children: [
            GradBox(p.grad, width: 60, height: 60, radius: BorderRadius.circular(14)),
            const SizedBox(width: 13),
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(p.name, style: sans(15, w: 800)),
                  Text(fmt(p.price), style: sans(14, w: 800)),
                ]),
                const SizedBox(height: 3),
                Text('${p.area}, ${p.city} · Possession ${p.possession}', style: sans(11.5, color: C.muted)),
                const SizedBox(height: 11),
                Row(children: [
                  Expanded(child: ProgressBarX(p.progress.toDouble())),
                  const SizedBox(width: 9),
                  Text('${p.progress}%', style: sans(11, w: 800, color: C.blue)),
                ]),
              ]),
            ),
          ]),
        ),
      );
}

class GridCard extends StatelessWidget {
  final Project p;
  const GridCard(this.p, {super.key});

  @override
  Widget build(BuildContext context) => GestureDetector(
        onTap: () => openDetail(context, p.id),
        child: Container(
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: C.border),
          ),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            GradBox(
              p.grad,
              height: 118,
              radius: const BorderRadius.vertical(top: Radius.circular(17)),
              child: Stack(children: [
                const Positioned(top: 8, left: 8, child: ReraBadge(label: 'RERA', small: true)),
                Positioned(top: 8, right: 8, child: HeartBtn(p.id, size: 27)),
              ]),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(11, 10, 11, 12),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Text(p.name, style: sans(13, w: 800), maxLines: 1, overflow: TextOverflow.ellipsis),
                const SizedBox(height: 2),
                Text(p.area, style: sans(10.5, color: C.muted)),
                const SizedBox(height: 7),
                Text(fmt(p.price), style: sans(13.5, w: 800)),
                const SizedBox(height: 6),
                Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                  Text(p.bhk, style: sans(10, w: 700, color: C.blue)),
                  Text('${p.roi}% ROI', style: sans(10, w: 700, color: C.emeraldDark)),
                ]),
              ]),
            ),
          ]),
        ),
      );
}
