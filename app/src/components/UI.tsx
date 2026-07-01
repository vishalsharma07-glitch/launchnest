import React from 'react';
import { Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font } from '../theme';
import { HeartIcon, StarIcon } from './Icons';

/** Serif display text (Newsreader 500) */
export function Serif({ children, style, italic }: { children: React.ReactNode; style?: StyleProp<TextStyle>; italic?: boolean }) {
  return <Text style={[{ fontFamily: italic ? font.serifItalic : font.serif, color: colors.ink }, style]}>{children}</Text>;
}

/** Body text (Manrope). weight: 400|500|600|700|800 */
export function Sans({
  children, style, weight = 400, color = colors.ink, size = 13,
}: {
  children: React.ReactNode; style?: StyleProp<TextStyle>; weight?: 400 | 500 | 600 | 700 | 800; color?: string; size?: number;
}) {
  const fam =
    weight === 800 ? font.sansExtraBold : weight === 700 ? font.sansBold : weight === 600 ? font.sansSemiBold : weight === 500 ? font.sansMedium : font.sans;
  return <Text style={[{ fontFamily: fam, color, fontSize: size }, style]}>{children}</Text>;
}

/** White frosted pill with green star: "RERA Verified" */
export function ReraBadge({ label = 'RERA Verified', small }: { label?: string; small?: boolean }) {
  return (
    <View
      style={{
        flexDirection: 'row', alignItems: 'center', gap: small ? 3 : 5,
        paddingVertical: small ? 3 : 5, paddingHorizontal: small ? 7 : 9,
        borderRadius: 20, backgroundColor: 'rgba(255,255,255,.92)',
      }}
    >
      <StarIcon size={small ? 10 : 12} color={colors.emerald} />
      <Sans size={small ? 8.5 : 10} weight={800} color={colors.emeraldDark}>{label}</Sans>
    </View>
  );
}

export function HeartButton({
  saved, onPress, size = 32, iconSize = 17,
}: { saved: boolean; onPress: () => void; size?: number; iconSize?: number }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={{
        width: size, height: size, borderRadius: 10, backgroundColor: 'rgba(255,255,255,.92)',
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      <HeartIcon size={iconSize} color={saved ? colors.red : colors.muted} fill={saved ? colors.red : 'none'} />
    </Pressable>
  );
}

/** Blue→emerald progress bar */
export function ProgressBar({ pct, height = 7, track = colors.border }: { pct: number; height?: number; track?: string }) {
  return (
    <View style={{ height, borderRadius: height, backgroundColor: track, overflow: 'hidden', flex: 1 }}>
      <LinearGradient
        colors={[colors.blue, colors.emerald]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ height: '100%', width: `${pct}%`, borderRadius: height }}
      />
    </View>
  );
}

/** Section heading row: serif title + optional "See all" */
export function SectionHeader({
  title, sub, action, onAction, dark,
}: { title: string; sub?: string; action?: string; onAction?: () => void; dark?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22, paddingTop: 24, paddingBottom: 12 }}>
      <View>
        <Serif style={{ fontSize: 20, color: dark ? '#fff' : colors.ink }}>{title}</Serif>
        {sub ? <Sans size={12} color={colors.muted} style={{ marginTop: 1 }}>{sub}</Sans> : null}
      </View>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Sans size={12.5} weight={700} color={colors.blue}>{action}</Sans>
        </Pressable>
      ) : null}
    </View>
  );
}

/** Full-width primary CTA */
export function PrimaryButton({
  label, onPress, icon, height = 56, backgroundColor = colors.blue,
}: { label: string; onPress?: () => void; icon?: React.ReactNode; height?: number; backgroundColor?: string }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        height, borderRadius: 16, backgroundColor,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        shadowColor: colors.blue, shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: { width: 0, height: 12 },
        elevation: 8,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <Sans size={15.5} weight={800} color="#fff">{label}</Sans>
      {icon}
    </Pressable>
  );
}
