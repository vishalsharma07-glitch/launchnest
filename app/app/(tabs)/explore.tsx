import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/theme';
import { projects } from '../../src/data/projects';
import { GridCard, useOpenDetail } from '../../src/components/PropertyCards';
import { Sans } from '../../src/components/UI';
import { ChevronDownIcon, FilterIcon, MapIcon, SearchIcon } from '../../src/components/Icons';

const STATUS_CHIPS = ['All', 'New launch', 'Ready to move', 'Under construction'];
const FILTER_PILLS = [
  { k: 'Budget', v: '₹80L – ₹3Cr' },
  { k: 'BHK', v: '3 BHK' },
  { k: 'Possession', v: 'Any' },
  { k: 'RERA', v: 'Verified' },
];

const PINS = [
  { id: 'p1', top: '26%', left: '30%' },
  { id: 'p6', top: '48%', left: '62%' },
  { id: 'p3', top: '64%', left: '28%' },
  { id: 'p4', top: '38%', left: '76%' },
  { id: 'p5', top: '74%', left: '58%' },
] as const;

export default function Explore() {
  const insets = useSafeAreaInsets();
  const open = useOpenDetail();
  const [status, setStatus] = useState('All');
  const [mapMode, setMapMode] = useState(false);

  const list = projects.filter((p) => status === 'All' || p.status === status);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* sticky header */}
      <View
        style={{
          paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 12,
          backgroundColor: 'rgba(251,251,253,.96)', borderBottomWidth: 1, borderBottomColor: 'rgba(11,30,80,.05)', zIndex: 5,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13 }}>
          <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9, height: 48, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.borderInput, paddingHorizontal: 14 }}>
            <SearchIcon size={18} color={colors.muted} strokeWidth={1.8} />
            <Sans size={13.5} color={colors.muted}>Area, project or builder</Sans>
          </View>
          <Pressable
            onPress={() => setMapMode(!mapMode)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, height: 48, paddingHorizontal: 15, borderRadius: 14, backgroundColor: colors.ink }}
          >
            <MapIcon size={17} color="#fff" />
            <Sans size={13} weight={800} color="#fff">{mapMode ? 'List' : 'Map'}</Sans>
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {STATUS_CHIPS.map((c) => {
            const sel = c === status;
            return (
              <Pressable
                key={c}
                onPress={() => setStatus(c)}
                style={{
                  paddingVertical: 8, paddingHorizontal: 14, borderRadius: 30,
                  backgroundColor: sel ? colors.ink : '#fff',
                  borderWidth: 1, borderColor: sel ? colors.ink : colors.borderInput,
                }}
              >
                <Sans size={12.5} weight={700} color={sel ? '#fff' : colors.slate}>{c}</Sans>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 118 + insets.bottom }}>
        {/* filter pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 12, backgroundColor: 'rgba(10,77,255,.07)', borderWidth: 1, borderColor: 'rgba(10,77,255,.14)' }}>
            <FilterIcon size={14} color={colors.blue} strokeWidth={2} />
            <Sans size={12} weight={700} color={colors.blue}>Filters</Sans>
          </View>
          {FILTER_PILLS.map((f) => (
            <View key={f.k} style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.borderInput }}>
              <Sans size={12} weight={600} color={colors.slate}>{f.k} </Sans>
              <Sans size={12} weight={800}>{f.v}</Sans>
              <ChevronDownIcon size={13} color={colors.muted} />
            </View>
          ))}
        </ScrollView>

        {mapMode ? (
          /* map mode */
          <View style={{ marginHorizontal: 20, marginTop: 14, height: 420, borderRadius: 22, overflow: 'hidden', backgroundColor: '#e3ebf5', borderWidth: 1, borderColor: colors.borderInput }}>
            {/* grid lines */}
            {Array.from({ length: 10 }).map((_, i) => (
              <View key={`h${i}`} style={{ position: 'absolute', top: i * 42, left: 0, right: 0, height: 1, backgroundColor: 'rgba(10,77,255,.06)' }} />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <View key={`v${i}`} style={{ position: 'absolute', left: i * 42, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(10,77,255,.06)' }} />
            ))}
            {/* roads */}
            <View style={{ position: 'absolute', top: '34%', left: '10%', right: '30%', height: 14, backgroundColor: 'rgba(0,182,122,.25)', borderRadius: 8, transform: [{ rotate: '-8deg' }] }} />
            <View style={{ position: 'absolute', top: '60%', left: '30%', right: '8%', height: 11, backgroundColor: 'rgba(10,77,255,.16)', borderRadius: 8, transform: [{ rotate: '6deg' }] }} />
            {PINS.map((pin) => {
              const p = projects.find((x) => x.id === pin.id)!;
              return (
                <Pressable key={pin.id} onPress={() => open(p.id)} style={{ position: 'absolute', top: pin.top as never, left: pin.left as never, alignItems: 'center' }}>
                  <View style={{ paddingVertical: 5, paddingHorizontal: 10, borderRadius: 20, backgroundColor: colors.ink }}>
                    <Sans size={11} weight={800} color="#fff">{p.name.split(' ')[0]} · {p.roi}%</Sans>
                  </View>
                  <View style={{ width: 10, height: 10, backgroundColor: colors.ink, transform: [{ rotate: '45deg' }], marginTop: -5 }} />
                </Pressable>
              );
            })}
            <View style={{ position: 'absolute', bottom: 14, left: 14, right: 14, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, paddingHorizontal: 13, borderRadius: 15, backgroundColor: 'rgba(255,255,255,.85)', borderWidth: 1, borderColor: 'rgba(255,255,255,.6)' }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.emerald }} />
              <Sans size={12} weight={700}>{list.length} verified projects in view</Sans>
            </View>
          </View>
        ) : (
          /* grid mode */
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 }}>
              <Sans size={13} weight={800}>{list.length} projects</Sans>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Sans size={12} weight={700} color={colors.mutedDark}>Sort: Relevance</Sans>
                <ChevronDownIcon size={13} color={colors.mutedDark} />
              </View>
            </View>
            <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 13 }}>
              {list.map((p) => (
                <View key={p.id} style={{ width: '48%', flexGrow: 1, flexBasis: '40%' }}>
                  <GridCard p={p} />
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
