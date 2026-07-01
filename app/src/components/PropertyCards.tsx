import React from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fmt } from '../theme';
import { Project } from '../data/projects';
import { useApp } from '../state/AppState';
import { GradBox } from './GradBox';
import { HeartButton, ProgressBar, ReraBadge, Sans } from './UI';
import { HeartIcon, PinIcon, StarIcon } from './Icons';

export function useOpenDetail() {
  const router = useRouter();
  const { setDetailId } = useApp();
  return (id: string) => {
    setDetailId(id);
    router.push('/property');
  };
}

/** Large horizontal-carousel card ("New launches") */
export function LaunchCard({ p }: { p: Project }) {
  const { savedIds, toggleSave } = useApp();
  const open = useOpenDetail();
  const saved = savedIds.includes(p.id);
  return (
    <Pressable
      onPress={() => open(p.id)}
      style={{
        width: 262, borderRadius: 22, overflow: 'hidden', backgroundColor: '#fff',
        borderWidth: 1, borderColor: colors.border,
        shadowColor: 'rgba(10,30,80,1)', shadowOpacity: 0.18, shadowRadius: 20, shadowOffset: { width: 0, height: 10 },
        elevation: 5,
      }}
    >
      <GradBox colors={p.grad} style={{ height: 172 }}>
        <View style={{ position: 'absolute', top: 12, left: 12 }}>
          <ReraBadge />
        </View>
        <View style={{ position: 'absolute', top: 11, right: 11 }}>
          <HeartButton saved={saved} onPress={() => toggleSave(p.id)} />
        </View>
        <View
          style={{
            position: 'absolute', bottom: 11, left: 12, paddingVertical: 5, paddingHorizontal: 10,
            borderRadius: 9, backgroundColor: 'rgba(11,15,23,.62)', flexDirection: 'row',
          }}
        >
          <Sans size={11} weight={800} color="#fff">{fmt(p.price)}</Sans>
          <Sans size={11} weight={500} color="rgba(255,255,255,.7)"> onward</Sans>
        </View>
      </GradBox>
      <View style={{ paddingHorizontal: 14, paddingTop: 13, paddingBottom: 15 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Sans size={15} weight={800}>{p.name}</Sans>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
            <StarIcon size={12} color={colors.gold} />
            <Sans size={11} weight={700}>{p.rating}</Sans>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 }}>
          <PinIcon size={12} color={colors.muted} />
          <Sans size={12} color={colors.muted}>{p.area}, {p.city}</Sans>
        </View>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 11 }}>
          <View style={{ paddingVertical: 4, paddingHorizontal: 9, borderRadius: 8, backgroundColor: colors.chipBg }}>
            <Sans size={10.5} weight={700} color={colors.slate}>{p.bhk}</Sans>
          </View>
          <View style={{ paddingVertical: 4, paddingHorizontal: 9, borderRadius: 8, backgroundColor: 'rgba(10,77,255,.07)' }}>
            <Sans size={10.5} weight={700} color={colors.blue}>{p.roi}% ROI</Sans>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

/** Horizontal row card with square image ("Ready to move") */
export function RowCard({ p }: { p: Project }) {
  const { savedIds, toggleSave } = useApp();
  const open = useOpenDetail();
  const saved = savedIds.includes(p.id);
  return (
    <Pressable
      onPress={() => open(p.id)}
      style={{
        flexDirection: 'row', gap: 13, padding: 11, borderRadius: 20, backgroundColor: '#fff',
        borderWidth: 1, borderColor: colors.border,
      }}
    >
      <GradBox colors={p.grad} style={{ width: 104, height: 104, borderRadius: 15 }}>
        <View
          style={{
            position: 'absolute', bottom: 7, left: 7, paddingVertical: 3, paddingHorizontal: 7,
            borderRadius: 7, backgroundColor: 'rgba(0,182,122,.92)',
          }}
        >
          <Sans size={9} weight={800} color="#fff">Ready</Sans>
        </View>
      </GradBox>
      <View style={{ flex: 1, paddingVertical: 3, paddingRight: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Sans size={15} weight={800}>{p.name}</Sans>
          <Pressable hitSlop={8} onPress={() => toggleSave(p.id)}>
            <HeartIcon size={17} color={saved ? colors.red : colors.muted} fill={saved ? colors.red : 'none'} strokeWidth={1.6} />
          </Pressable>
        </View>
        <Sans size={11.5} color={colors.muted} style={{ marginTop: 3 }}>{p.area}, {p.city}</Sans>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
          <StarIcon size={12} color={colors.emerald} />
          <Sans size={11} weight={700} color={colors.emeraldDark}>{p.builder}</Sans>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
          <Sans size={15} weight={800}>{fmt(p.price)}</Sans>
          <Sans size={11} weight={700} color={colors.blue}>{p.bhk}</Sans>
        </View>
      </View>
    </Pressable>
  );
}

/** Compact card with progress bar ("Under construction") */
export function ProgressCard({ p }: { p: Project }) {
  const open = useOpenDetail();
  return (
    <Pressable
      onPress={() => open(p.id)}
      style={{ padding: 13, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}
    >
      <View style={{ flexDirection: 'row', gap: 13 }}>
        <GradBox colors={p.grad} style={{ width: 60, height: 60, borderRadius: 14 }} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Sans size={15} weight={800}>{p.name}</Sans>
            <Sans size={14} weight={800}>{fmt(p.price)}</Sans>
          </View>
          <Sans size={11.5} color={colors.muted} style={{ marginTop: 3 }}>
            {p.area}, {p.city} · Possession {p.possession}
          </Sans>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 11 }}>
            <ProgressBar pct={p.progress} />
            <Sans size={11} weight={800} color={colors.blue}>{p.progress}%</Sans>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

/** Two-column explore grid card */
export function GridCard({ p }: { p: Project }) {
  const { savedIds, toggleSave } = useApp();
  const open = useOpenDetail();
  const saved = savedIds.includes(p.id);
  return (
    <Pressable
      onPress={() => open(p.id)}
      style={{
        flex: 1, borderRadius: 18, overflow: 'hidden', backgroundColor: '#fff',
        borderWidth: 1, borderColor: colors.border,
      }}
    >
      <GradBox colors={p.grad} style={{ height: 118 }}>
        <View style={{ position: 'absolute', top: 8, left: 8 }}>
          <ReraBadge label="RERA" small />
        </View>
        <View style={{ position: 'absolute', top: 8, right: 8 }}>
          <HeartButton saved={saved} onPress={() => toggleSave(p.id)} size={27} iconSize={14} />
        </View>
      </GradBox>
      <View style={{ paddingHorizontal: 11, paddingTop: 10, paddingBottom: 12 }}>
        <Sans size={13} weight={800} style={{ flexShrink: 1 }} >{p.name}</Sans>
        <Sans size={10.5} color={colors.muted} style={{ marginTop: 2 }}>{p.area}</Sans>
        <Sans size={13.5} weight={800} style={{ marginTop: 7 }}>{fmt(p.price)}</Sans>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <Sans size={10} weight={700} color={colors.blue}>{p.bhk}</Sans>
          <Sans size={10} weight={700} color={colors.emeraldDark}>{p.roi}% ROI</Sans>
        </View>
      </View>
    </Pressable>
  );
}
