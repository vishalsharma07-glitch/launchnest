import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmtC } from '../src/theme';
import { projectById, unitBreakdown, unitRows } from '../src/data/projects';
import { useApp } from '../src/state/AppState';
import { Sans, Serif } from '../src/components/UI';
import { ArrowRightIcon, BackIcon } from '../src/components/Icons';

export default function UnitSelection() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { detailId, selectedUnit, setSelectedUnit } = useApp();
  const p = projectById(detailId);
  const rows = unitRows(Math.round(p.price * 0.72));
  const bd = selectedUnit ? unitBreakdown(selectedUnit.price) : null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* header */}
      <View
        style={{
          paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 14,
          flexDirection: 'row', alignItems: 'center', gap: 13,
          backgroundColor: 'rgba(251,251,253,.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(11,30,80,.05)', zIndex: 5,
        }}
      >
        <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.borderInput, alignItems: 'center', justifyContent: 'center' }}>
          <BackIcon size={19} />
        </Pressable>
        <View>
          <Serif style={{ fontSize: 19 }}>Select your unit</Serif>
          <Sans size={11.5} color={colors.muted}>{p.name} · Tower A</Sans>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 + insets.bottom }}>
        {/* legend */}
        <View style={{ flexDirection: 'row', gap: 16, paddingHorizontal: 22, paddingTop: 16, paddingBottom: 8 }}>
          {[
            { label: 'Available', box: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.emerald } },
            { label: 'Reserved', box: { backgroundColor: colors.amber } },
            { label: 'Booked', box: { backgroundColor: '#d6dae4' } },
          ].map((l) => (
            <View key={l.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={[{ width: 13, height: 13, borderRadius: 4 }, l.box]} />
              <Sans size={11} weight={700} color={colors.slate}>{l.label}</Sans>
            </View>
          ))}
        </View>

        {/* floor grid */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
          <View style={{ borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, paddingVertical: 14, paddingHorizontal: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, paddingBottom: 10 }}>
              <Sans size={9} weight={800} color={colors.muted} style={{ letterSpacing: 0.5, width: 30 }}>FLOOR</Sans>
              <View style={{ flex: 1, flexDirection: 'row', gap: 7 }}>
                {['A', 'B', 'C', 'D'].map((c) => (
                  <Sans key={c} size={10} weight={800} color={colors.muted} style={{ flex: 1, textAlign: 'center' }}>{c}</Sans>
                ))}
              </View>
            </View>
            {rows.map((row) => (
              <View key={row.f} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 7 }}>
                <Sans size={11} weight={800} color={colors.mutedDark} style={{ width: 22, textAlign: 'center' }}>{row.f}</Sans>
                <View style={{ flex: 1, flexDirection: 'row', gap: 7 }}>
                  {row.cols.map((u) => {
                    const sel = selectedUnit?.num === u.num;
                    const avail = u.st === 'available';
                    return (
                      <Pressable
                        key={u.num}
                        disabled={!avail}
                        onPress={() => setSelectedUnit(u)}
                        style={{
                          flex: 1, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center',
                          backgroundColor: sel ? colors.blue : avail ? '#fff' : u.st === 'reserved' ? colors.amber : '#d6dae4',
                          borderWidth: avail && !sel ? 1.5 : 0,
                          borderColor: colors.emerald,
                        }}
                      >
                        <Sans size={10.5} weight={800} color={sel ? '#fff' : avail ? colors.emeraldDark : u.st === 'reserved' ? '#fff' : '#9aa0b2'}>
                          {u.num}
                        </Sans>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* selected unit breakdown */}
        {selectedUnit && bd && (
          <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
            <LinearGradient colors={['#0b0f17', '#16213e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 16, paddingHorizontal: 18, borderRadius: 18, overflow: 'hidden' }}>
              <View style={{ position: 'absolute', top: -20, right: -10, width: 110, height: 110, borderRadius: 55, backgroundColor: 'rgba(0,182,122,.22)' }} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 }}>
                <View>
                  <Sans size={11} color="rgba(255,255,255,.6)">Unit selected</Sans>
                  <Sans size={19} weight={800} color="#fff">Unit {selectedUnit.num} · Tower A</Sans>
                </View>
                <View style={{ paddingVertical: 5, paddingHorizontal: 11, borderRadius: 20, backgroundColor: 'rgba(0,182,122,.2)' }}>
                  <Sans size={10.5} weight={800} color={colors.emeraldNeon}>Available</Sans>
                </View>
              </View>
              <View style={{ gap: 8 }}>
                {bd.lines.map((b) => (
                  <View key={b.k} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Sans size={12} color="rgba(255,255,255,.62)">{b.k}</Sans>
                    <Sans size={12.5} weight={700} color="#fff">₹{fmtC(b.v)}</Sans>
                  </View>
                ))}
              </View>
              <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,.12)', marginVertical: 12 }} />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Sans size={13} weight={800} color="#fff">All-inclusive</Sans>
                <Sans size={19} weight={800} color="#fff">₹{fmtC(bd.total)}</Sans>
              </View>
            </LinearGradient>
          </View>
        )}
      </ScrollView>

      {/* sticky token CTA */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 18, paddingTop: 12, paddingBottom: insets.bottom + 14, backgroundColor: 'rgba(251,251,253,.96)' }}>
        <Pressable
          disabled={!selectedUnit}
          onPress={() => router.push('/booking')}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 56,
            borderRadius: 16, backgroundColor: selectedUnit ? colors.blue : '#b9c2d8',
            paddingLeft: 20, paddingRight: 8,
            shadowColor: colors.blue, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 9,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <View>
            <Sans size={11} weight={600} color="rgba(255,255,255,.7)">
              {selectedUnit && bd ? `Token ₹${fmtC(bd.token)} · refundable` : 'Pick an available unit above'}
            </Sans>
            <Sans size={15} weight={800} color="#fff">
              {selectedUnit ? `Book Unit ${selectedUnit.num} now` : 'Select a unit'}
            </Sans>
          </View>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRightIcon size={20} color="#fff" />
          </View>
        </Pressable>
      </View>
    </View>
  );
}
