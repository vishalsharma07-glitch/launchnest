import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../src/theme';
import { cityOptions, projects } from '../../src/data/projects';
import { useApp } from '../../src/state/AppState';
import { GradBox } from '../../src/components/GradBox';
import { Sans, SectionHeader, Serif } from '../../src/components/UI';
import { LaunchCard, ProgressCard, RowCard, useOpenDetail } from '../../src/components/PropertyCards';
import {
  BellIcon, CheckCircleIcon, ChevronDownIcon, FilterIcon, PinIcon, SearchIcon, ShieldCheckIcon, TrendUpIcon,
} from '../../src/components/Icons';

function CitySheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { city, setCity } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={{ flex: 1, backgroundColor: 'rgba(7,10,22,.5)' }} onPress={onClose}>
        <Pressable
          onPress={() => {}}
          style={{
            position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fff',
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            paddingTop: 20, paddingHorizontal: 18, paddingBottom: 30 + insets.bottom,
          }}
        >
          <View style={{ width: 42, height: 5, borderRadius: 3, backgroundColor: '#e3e6ee', alignSelf: 'center', marginBottom: 16 }} />
          <Serif style={{ fontSize: 21, marginBottom: 14 }}>Choose city</Serif>
          {cityOptions.map((c) => {
            const sel = c === city;
            return (
              <Pressable
                key={c}
                onPress={() => { setCity(c); onClose(); }}
                style={{
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
                  padding: 14, borderRadius: 14, marginBottom: 7,
                  backgroundColor: sel ? 'rgba(10,77,255,.07)' : '#f6f7fb',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11 }}>
                  <PinIcon size={18} color={sel ? colors.blue : colors.muted} />
                  <Sans size={14.5} weight={700} color={sel ? colors.blue : colors.inkSoft}>{c}</Sans>
                </View>
                {sel ? <CheckCircleIcon size={20} color={colors.blue} /> : null}
              </Pressable>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { city } = useApp();
  const open = useOpenDetail();
  const [cityOpen, setCityOpen] = useState(false);

  const inCity = projects.filter((p) => p.city === city);
  const pool = inCity.length ? inCity : projects;
  const newLaunches = projects.filter((p) => p.status === 'New launch').concat(pool.filter((p) => p.status !== 'New launch')).slice(0, 4);
  const ready = projects.filter((p) => p.status === 'Ready to move').slice(0, 2);
  const underC = projects.filter((p) => p.status === 'Under construction').slice(0, 2);
  const hotspots = [...projects].sort((a, b) => b.roi - a.roi).slice(0, 3);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 118 + insets.bottom }}>
        {/* header */}
        <LinearGradient
          colors={[colors.blueDark, colors.blueDeep, colors.blue]}
          locations={[0, 0.6, 1]}
          style={{
            paddingTop: insets.top + 12, paddingHorizontal: 22, paddingBottom: 16,
            borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <Pressable onPress={() => setCityOpen(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <PinIcon size={18} color="#fff" />
              <View>
                <Sans size={10} weight={600} color="rgba(255,255,255,.66)">LOCATION</Sans>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Sans size={15} weight={800} color="#fff">{city}</Sans>
                  <ChevronDownIcon size={14} color="#fff" />
                </View>
              </View>
            </Pressable>
            <Pressable
              onPress={() => router.push('/notifications')}
              style={{
                width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.14)',
                borderWidth: 1, borderColor: 'rgba(255,255,255,.16)', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <BellIcon size={20} color="#fff" />
              <View style={{ position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.emeraldNeon, borderWidth: 2, borderColor: colors.blueDeep }} />
            </Pressable>
          </View>
          <Serif style={{ fontSize: 25, color: '#fff', lineHeight: 29, marginBottom: 14 }}>
            Find a home worth{'\n'}
            <Serif italic style={{ fontSize: 25, color: '#fff' }}>launching</Serif> into.
          </Serif>
          <Pressable
            onPress={() => router.push('/(tabs)/explore')}
            style={{
              flexDirection: 'row', alignItems: 'center', gap: 11, height: 54, borderRadius: 16,
              backgroundColor: 'rgba(255,255,255,.96)', paddingHorizontal: 16,
              shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 17, shadowOffset: { width: 0, height: 12 }, elevation: 8,
            }}
          >
            <SearchIcon size={20} color={colors.muted} strokeWidth={1.8} />
            <Sans size={14} weight={500} color={colors.muted} style={{ flex: 1 }}>Search projects, builders, areas…</Sans>
            <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.blue, alignItems: 'center', justifyContent: 'center' }}>
              <FilterIcon size={18} color="#fff" strokeWidth={2} />
            </View>
          </Pressable>
        </LinearGradient>

        {/* quick stats */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 9, paddingHorizontal: 22, paddingTop: 16, paddingBottom: 4 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 9, paddingHorizontal: 14, borderRadius: 30, backgroundColor: 'rgba(0,182,122,.1)' }}>
            <ShieldCheckIcon size={15} color={colors.emerald} strokeWidth={1.8} />
            <Sans size={12} weight={700} color={colors.emeraldDark}>12.4k RERA-verified</Sans>
          </View>
          <View style={{ justifyContent: 'center', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 30, backgroundColor: 'rgba(10,77,255,.08)' }}>
            <Sans size={12} weight={700} color={colors.blue}>0% brokerage</Sans>
          </View>
          <View style={{ justifyContent: 'center', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 30, backgroundColor: colors.chipBg }}>
            <Sans size={12} weight={700} color={colors.mutedDark}>320+ builders</Sans>
          </View>
        </ScrollView>

        {/* featured offer */}
        <LinearGradient
          colors={['#0b0f17', '#1a2540']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{ marginHorizontal: 22, marginTop: 14, marginBottom: 4, borderRadius: 22, padding: 18, overflow: 'hidden' }}
        >
          <View style={{ position: 'absolute', top: -30, right: -20, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(0,182,122,.25)' }} />
          <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 4, paddingHorizontal: 9, borderRadius: 20, backgroundColor: 'rgba(0,182,122,.2)', marginBottom: 9 }}>
            <Sans size={10} weight={800} color={colors.emeraldNeon} style={{ letterSpacing: 0.4 }}>LAUNCH WEEK OFFER</Sans>
          </View>
          <Serif style={{ fontSize: 21, color: '#fff', lineHeight: 23 }}>Save up to ₹4 Lakh{'\n'}on token booking</Serif>
          <Sans size={12} color="rgba(255,255,255,.6)" style={{ marginTop: 6 }}>On select new launches · ends soon</Sans>
        </LinearGradient>

        {/* new launches */}
        <SectionHeader title="New launches" sub="Fresh inventory, best prices" action="See all" onAction={() => router.push('/(tabs)/explore')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={276} decelerationRate="fast" contentContainerStyle={{ gap: 14, paddingHorizontal: 22, paddingBottom: 6 }}>
          {newLaunches.map((p) => <LaunchCard key={p.id} p={p} />)}
        </ScrollView>

        {/* ready to move */}
        <SectionHeader title="Ready to move" action="See all" onAction={() => router.push('/(tabs)/explore')} />
        <View style={{ paddingHorizontal: 22, gap: 13 }}>
          {ready.map((p) => <RowCard key={p.id} p={p} />)}
        </View>

        {/* investment hotspots */}
        <LinearGradient
          colors={['#04130d', '#0b3d2e']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{ marginHorizontal: 22, marginTop: 24, borderRadius: 22, padding: 18, overflow: 'hidden' }}
        >
          <View style={{ position: 'absolute', top: -30, right: -30, width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(0,182,122,.28)' }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <TrendUpIcon size={18} color={colors.emeraldNeon} />
            <Serif style={{ fontSize: 19, color: '#fff' }}>Investment hotspots</Serif>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 11 }}>
            {hotspots.map((p) => (
              <Pressable
                key={p.id}
                onPress={() => open(p.id)}
                style={{ width: 148, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.07)', borderWidth: 1, borderColor: 'rgba(255,255,255,.1)', padding: 12 }}
              >
                <GradBox colors={p.grad} style={{ height: 72, borderRadius: 11, marginBottom: 10 }} />
                <Sans size={13} weight={800} color="#fff">{p.name}</Sans>
                <Sans size={11} color="rgba(255,255,255,.55)" style={{ marginTop: 2 }}>{p.area}</Sans>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
                  <Sans size={11} color="rgba(255,255,255,.6)">Est. ROI</Sans>
                  <Sans size={14} weight={800} color={colors.emeraldNeon}>{p.roi}%</Sans>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </LinearGradient>

        {/* under construction */}
        <SectionHeader title="Under construction" action="See all" onAction={() => router.push('/(tabs)/explore')} />
        <View style={{ paddingHorizontal: 22, gap: 13 }}>
          {underC.map((p) => <ProgressCard key={p.id} p={p} />)}
        </View>

        <Sans size={11} weight={600} color={colors.faint} style={{ textAlign: 'center', paddingTop: 28, paddingBottom: 10, letterSpacing: 0.3 }}>
          All projects verified against the RERA registry
        </Sans>
      </ScrollView>

      <CitySheet open={cityOpen} onClose={() => setCityOpen(false)} />
    </View>
  );
}
