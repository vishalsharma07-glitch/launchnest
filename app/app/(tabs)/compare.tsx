import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmt } from '../../src/theme';
import { projectById } from '../../src/data/projects';
import { useApp } from '../../src/state/AppState';
import { GradBox } from '../../src/components/GradBox';
import { Sans, Serif, ReraBadge } from '../../src/components/UI';
import { useOpenDetail } from '../../src/components/PropertyCards';
import { TrendUpIcon } from '../../src/components/Icons';

export default function Compare() {
  const insets = useSafeAreaInsets();
  const { compareIds } = useApp();
  const open = useOpenDetail();
  const a = projectById(compareIds[0]);
  const b = projectById(compareIds[1]);
  const winner = a.roi >= b.roi ? a : b;

  const rows: { k: string; a: string; b: string; hi?: 'a' | 'b' }[] = [
    { k: 'Starting price', a: fmt(a.price), b: fmt(b.price) },
    { k: 'Configurations', a: a.bhk, b: b.bhk },
    { k: 'Possession', a: a.possession, b: b.possession },
    { k: 'Est. ROI', a: `${a.roi}%`, b: `${b.roi}%`, hi: a.roi >= b.roi ? 'a' : 'b' },
    { k: 'Builder rating', a: `★ ${a.rating}`, b: `★ ${b.rating}`, hi: a.rating >= b.rating ? 'a' : 'b' },
    { k: 'Construction', a: `${a.progress}%`, b: `${b.progress}%` },
    { k: 'RERA ID', a: a.rera, b: b.rera },
    { k: 'Amenities', a: `${a.amenities.length} listed`, b: `${b.amenities.length} listed` },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 118 + insets.bottom }}
    >
      <View style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, paddingBottom: 16 }}>
        <Serif style={{ fontSize: 25 }}>Compare projects</Serif>
        <Sans size={13} color={colors.muted} style={{ marginTop: 4 }}>Side-by-side on what matters for investors.</Sans>
      </View>

      {/* header cards */}
      <View style={{ flexDirection: 'row', gap: 11, paddingHorizontal: 18, alignItems: 'center' }}>
        {[a, b].map((p, i) => (
          <React.Fragment key={p.id}>
            {i === 1 && (
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}>
                <Sans size={10} weight={800} color="#fff">VS</Sans>
              </View>
            )}
            <View style={{ flex: 1, borderRadius: 18, overflow: 'hidden', backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}>
              <GradBox colors={p.grad} style={{ height: 90 }}>
                <View style={{ position: 'absolute', top: 7, left: 7 }}>
                  <ReraBadge label="RERA" small />
                </View>
              </GradBox>
              <View style={{ paddingHorizontal: 11, paddingVertical: 10 }}>
                <Sans size={13} weight={800}>{p.name}</Sans>
                <Sans size={10.5} color={colors.muted} style={{ marginTop: 2 }}>{p.area}</Sans>
              </View>
            </View>
          </React.Fragment>
        ))}
      </View>

      {/* comparison rows */}
      <View style={{ paddingHorizontal: 18, paddingTop: 18 }}>
        <View style={{ borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }}>
          {rows.map((r) => (
            <View key={r.k} style={{ borderBottomWidth: 1, borderBottomColor: colors.chipBg }}>
              <Sans size={10} weight={800} color={colors.faint} style={{ textAlign: 'center', letterSpacing: 0.4, paddingTop: 9, paddingBottom: 3, textTransform: 'uppercase' }}>
                {r.k}
              </Sans>
              <View style={{ flexDirection: 'row', paddingBottom: 9 }}>
                <Sans size={13} weight={800} color={r.hi === 'a' ? colors.emeraldDark : colors.ink} style={{ flex: 1, textAlign: 'center', paddingHorizontal: 8 }}>
                  {r.a}
                </Sans>
                <View style={{ width: 1, backgroundColor: colors.chipBg }} />
                <Sans size={13} weight={800} color={r.hi === 'b' ? colors.emeraldDark : colors.ink} style={{ flex: 1, textAlign: 'center', paddingHorizontal: 8 }}>
                  {r.b}
                </Sans>
              </View>
            </View>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 11, marginTop: 16 }}>
          {[a, b].map((p) => (
            <Pressable
              key={p.id}
              onPress={() => open(p.id)}
              style={{ flex: 1, height: 50, borderRadius: 14, borderWidth: 1.5, borderColor: colors.borderInput, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}
            >
              <Sans size={13} weight={800}>View {p.name.split(' ')[0]}</Sans>
            </Pressable>
          ))}
        </View>

        <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 9, padding: 13, borderRadius: 14, backgroundColor: 'rgba(0,182,122,.06)' }}>
          <TrendUpIcon size={20} color={colors.emerald} />
          <Sans size={12} weight={700} color={colors.emeraldDark}>{winner.name} has the higher projected ROI</Sans>
        </View>
      </View>
    </ScrollView>
  );
}
