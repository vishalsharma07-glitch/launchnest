import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/theme';
import { projectById } from '../../src/data/projects';
import { useApp } from '../../src/state/AppState';
import { Sans, Serif } from '../../src/components/UI';
import { ArrowRightIcon, CheckIcon, ChatIcon, PhoneIcon, StarIcon } from '../../src/components/Icons';

const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const SLOTS = ['9:00 AM', '11:30 AM', '1:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'];
/** July 2026: 1st falls on Wednesday; 31 days. */
const LEAD_BLANKS = 2;
const DAYS_IN_MONTH = 31;
const UNAVAILABLE = new Set([3, 10, 17, 24, 31, 6, 20]);

export default function Visits() {
  const insets = useSafeAreaInsets();
  const { detailId } = useApp();
  const p = projectById(detailId);
  const [day, setDay] = useState(16);
  const [slot, setSlot] = useState('11:30 AM');

  const cells: (number | null)[] = [
    ...Array.from({ length: LEAD_BLANKS }, () => null),
    ...Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1),
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 190 + insets.bottom }}>
        <LinearGradient
          colors={[colors.blueDark, colors.blueDeep, colors.blue]}
          locations={[0, 0.7, 1]}
          style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, paddingBottom: 18, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 }}
        >
          <Serif style={{ fontSize: 25, color: '#fff' }}>Schedule a site visit</Serif>
          <Sans size={13} color="rgba(255,255,255,.72)" style={{ marginTop: 5 }}>{p.name} · {p.area}, {p.city}</Sans>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14, paddingVertical: 11, paddingHorizontal: 14, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,.16)' }}>
            <CheckIcon size={18} color={colors.emeraldNeon} strokeWidth={2} />
            <Sans size={12} weight={600} color="#fff">Free cab pickup for confirmed visits</Sans>
          </View>
        </LinearGradient>

        <View style={{ paddingHorizontal: 22, paddingTop: 20 }}>
          <Sans size={13} weight={800} style={{ marginBottom: 13 }}>Pick a date · July 2026</Sans>
          <View style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 20, paddingVertical: 16, paddingHorizontal: 14 }}>
            <View style={{ flexDirection: 'row', marginBottom: 8 }}>
              {WEEK.map((w) => (
                <Sans key={w} size={10} weight={800} color={colors.faint} style={{ flex: 1, textAlign: 'center' }}>{w}</Sans>
              ))}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {cells.map((d, i) => {
                if (d === null) return <View key={`b${i}`} style={{ width: `${100 / 7}%`, aspectRatio: 1 }} />;
                const sel = d === day;
                const off = UNAVAILABLE.has(d);
                return (
                  <View key={d} style={{ width: `${100 / 7}%`, aspectRatio: 1, padding: 2 }}>
                    <Pressable
                      disabled={off}
                      onPress={() => setDay(d)}
                      style={{
                        flex: 1, borderRadius: 11, alignItems: 'center', justifyContent: 'center',
                        backgroundColor: sel ? colors.blue : 'transparent',
                      }}
                    >
                      <Sans size={13} weight={700} color={sel ? '#fff' : off ? '#d6dae4' : colors.inkSoft}>{d}</Sans>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>

          <Sans size={13} weight={800} style={{ marginTop: 22, marginBottom: 13 }}>Available time slots</Sans>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {SLOTS.map((t) => {
              const sel = t === slot;
              return (
                <Pressable
                  key={t}
                  onPress={() => setSlot(t)}
                  style={{
                    flexBasis: '30%', flexGrow: 1, height: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: sel ? colors.ink : '#fff',
                    borderWidth: sel ? 0 : 1, borderColor: colors.borderInput,
                  }}
                >
                  <Sans size={12.5} weight={800} color={sel ? '#fff' : colors.slate}>{t}</Sans>
                </Pressable>
              );
            })}
          </View>

          <Sans size={13} weight={800} style={{ marginTop: 22, marginBottom: 13 }}>Your builder representative</Sans>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14, borderRadius: 18, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}>
            <LinearGradient colors={['#0a2540', '#3b6fd4']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' }}>
              <Sans size={18} weight={800} color="#fff">PK</Sans>
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Sans size={14.5} weight={800}>Priya Kulkarni</Sans>
                <StarIcon size={14} color={colors.blue} />
              </View>
              <Sans size={11.5} color={colors.muted} style={{ marginTop: 2 }}>Sales lead · {p.builder} · ★ 4.9</Sans>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(0,182,122,.1)', alignItems: 'center', justifyContent: 'center' }}>
                <PhoneIcon size={18} color={colors.emerald} />
              </View>
              <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(10,77,255,.08)', alignItems: 'center', justifyContent: 'center' }}>
                <ChatIcon size={18} color={colors.blue} />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* confirm CTA above the tab bar */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: insets.bottom + 96, paddingHorizontal: 18 }}>
        <Pressable
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 56,
            borderRadius: 16, backgroundColor: colors.blue, paddingLeft: 20, paddingRight: 8,
            shadowColor: colors.blue, shadowOpacity: 0.45, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 9,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <View>
            <Sans size={11} weight={600} color="rgba(255,255,255,.7)">
              {new Date(2026, 6, day).toLocaleDateString('en-IN', { weekday: 'short' })} {day} Jul · {slot}
            </Sans>
            <Sans size={15} weight={800} color="#fff">Confirm visit</Sans>
          </View>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRightIcon size={20} color="#fff" />
          </View>
        </Pressable>
      </View>
    </View>
  );
}
