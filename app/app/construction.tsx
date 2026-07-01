import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../src/theme';
import { projectById } from '../src/data/projects';
import { useApp } from '../src/state/AppState';
import { GradBox } from '../src/components/GradBox';
import { ProgressBar, Sans, Serif } from '../src/components/UI';
import { BackIcon, PlayIcon } from '../src/components/Icons';

const MILESTONES = [
  { t: 'Land clearance & RERA filing', d: 'Jan 2025', state: 'done' },
  { t: 'Foundation & basement', d: 'Jun 2025', state: 'done' },
  { t: 'Structure — 22 floors', d: 'Apr 2026', state: 'done' },
  { t: 'Brickwork & MEP', d: 'In progress', state: 'active', bar: 48 },
  { t: 'Finishing & interiors', d: 'Est. Aug 2026', state: 'todo' },
  { t: 'Handover & possession', d: 'Est. Dec 2026', state: 'todo' },
] as const;

export default function Construction() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { detailId } = useApp();
  const p = projectById(detailId);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}>
      {/* hero */}
      <GradBox colors={p.grad} style={{ height: 230 }}>
        <LinearGradient colors={['rgba(0,0,0,.3)', 'transparent', 'rgba(0,0,0,.55)']} locations={[0, 0.4, 1]} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
        <Pressable
          onPress={() => router.back()}
          style={{ position: 'absolute', top: insets.top + 10, left: 18, width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.92)', alignItems: 'center', justifyContent: 'center' }}
        >
          <BackIcon size={20} />
        </Pressable>
        <View style={{ position: 'absolute', bottom: 18, left: 20, right: 20 }}>
          <Sans size={11} weight={700} color="rgba(255,255,255,.8)">CONSTRUCTION UPDATES</Sans>
          <Serif style={{ fontSize: 25, color: '#fff', marginTop: 3 }}>{p.name}</Serif>
        </View>
      </GradBox>

      {/* progress summary card */}
      <View
        style={{
          marginTop: -30, marginHorizontal: 18, padding: 18, borderRadius: 20, backgroundColor: '#fff',
          borderWidth: 1, borderColor: colors.border,
          shadowColor: 'rgba(10,30,80,1)', shadowOpacity: 0.22, shadowRadius: 20, shadowOffset: { width: 0, height: 14 }, elevation: 8,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <View>
            <Sans size={11} weight={600} color={colors.muted}>Overall completion</Sans>
            <Sans size={30} weight={800}>{p.progress}%</Sans>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(0,182,122,.1)', paddingVertical: 5, paddingHorizontal: 11, borderRadius: 20 }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.emerald }} />
            <Sans size={11} weight={800} color={colors.emeraldDark}>On schedule</Sans>
          </View>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <ProgressBar pct={p.progress} height={9} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          <Sans size={11} weight={600} color={colors.muted}>Updated 2 days ago</Sans>
          <Sans size={11} weight={600} color={colors.muted}>Possession {p.possession}</Sans>
        </View>
      </View>

      {/* latest media */}
      <View style={{ paddingTop: 20, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 12 }}>
          <Sans size={13} weight={800}>Latest site media</Sans>
          <Sans size={11} color={colors.muted}>Jul 2026</Sans>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 11, paddingHorizontal: 20 }}>
          <GradBox colors={['#3b6fd4', '#1d4680', '#0a2540']} style={{ width: 200, height: 130, borderRadius: 16 }}>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,.9)', alignItems: 'center', justifyContent: 'center' }}>
                <PlayIcon size={18} />
              </View>
            </View>
            <View style={{ position: 'absolute', bottom: 8, left: 10, paddingVertical: 3, paddingHorizontal: 8, borderRadius: 12, backgroundColor: 'rgba(0,0,0,.4)' }}>
              <Sans size={10} weight={800} color="#fff">Drone flythrough</Sans>
            </View>
          </GradBox>
          <GradBox colors={['#0b3d2e', '#1f8a5f', '#39c98a']} style={{ width: 160, height: 130, borderRadius: 16 }} />
          <GradBox colors={['#24303a', '#5f7488', '#9fb2c4']} style={{ width: 160, height: 130, borderRadius: 16 }} />
        </ScrollView>
      </View>

      {/* milestone timeline */}
      <View style={{ paddingHorizontal: 22, paddingTop: 20 }}>
        <Sans size={13} weight={800} style={{ marginBottom: 16 }}>Milestone timeline</Sans>
        <View style={{ paddingLeft: 8 }}>
          {MILESTONES.map((m, i) => {
            const done = m.state === 'done';
            const active = m.state === 'active';
            const dot = done ? colors.emerald : active ? colors.blue : '#d6dae4';
            const ring = done ? 'rgba(0,182,122,.15)' : active ? 'rgba(10,77,255,.15)' : 'rgba(214,218,228,.3)';
            return (
              <View key={m.t} style={{ flexDirection: 'row', gap: 14, paddingBottom: i < MILESTONES.length - 1 ? 18 : 0 }}>
                <View style={{ alignItems: 'center' }}>
                  <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: dot, borderWidth: 4, borderColor: ring }} />
                  {i < MILESTONES.length - 1 && <View style={{ flex: 1, width: 2, backgroundColor: colors.border, marginTop: 2 }} />}
                </View>
                <View style={{ flex: 1, paddingBottom: 4 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Sans size={13.5} weight={800} color={m.state === 'todo' ? colors.muted : colors.ink}>{m.t}</Sans>
                    <Sans size={11} weight={700} color={colors.muted}>{m.d}</Sans>
                  </View>
                  {active && 'bar' in m && (
                    <View style={{ flexDirection: 'row', marginTop: 9 }}>
                      <ProgressBar pct={m.bar} />
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}
