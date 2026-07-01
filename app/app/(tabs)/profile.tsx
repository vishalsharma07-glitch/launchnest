import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmt } from '../../src/theme';
import { projectById, projects } from '../../src/data/projects';
import { useApp } from '../../src/state/AppState';
import { GradBox } from '../../src/components/GradBox';
import { Sans, Serif } from '../../src/components/UI';
import { useOpenDetail } from '../../src/components/PropertyCards';
import { ChevronRightIcon, GearIcon, StarIcon } from '../../src/components/Icons';

const MENU = [
  { label: 'Visit history', sub: '3 visits · 1 upcoming', color: colors.blue, bg: 'rgba(10,77,255,.08)', href: '/(tabs)/visits' },
  { label: 'My documents', sub: 'KYC, agreements, receipts', color: colors.emerald, bg: 'rgba(0,182,122,.1)', href: '/booking' },
  { label: 'Loan status', sub: 'HDFC · ₹1.2 Cr sanctioned', color: colors.purple, bg: 'rgba(108,71,182,.1)', href: '/loan' },
  { label: 'Notifications', sub: 'Price drops & updates', color: colors.amber, bg: 'rgba(224,138,43,.12)', href: '/notifications' },
] as const;

export default function Profile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { savedIds, detailId } = useApp();
  const open = useOpenDetail();
  const booked = projectById(detailId);
  const saved = projects.filter((p) => savedIds.includes(p.id));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.bg }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 118 + insets.bottom }}
    >
      <LinearGradient
        colors={[colors.blueDark, colors.blueDeep, colors.blue]}
        locations={[0, 0.7, 1]}
        style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, paddingBottom: 26, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 62, height: 62, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Sans size={22} weight={800} color={colors.blueDeep}>RS</Sans>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Sans size={18} weight={800} color="#fff">Rahul Sharma</Sans>
              <StarIcon size={15} color={colors.emeraldNeon} />
            </View>
            <Sans size={12.5} color="rgba(255,255,255,.72)" style={{ marginTop: 2 }}>+91 98765 43210 · KYC verified</Sans>
          </View>
          <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.14)', alignItems: 'center', justifyContent: 'center' }}>
            <GearIcon size={18} color="#fff" />
          </View>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
          {[
            { n: String(savedIds.length), label: 'Saved' },
            { n: '1', label: 'Booked' },
            { n: '3', label: 'Visits' },
          ].map((s) => (
            <View key={s.label} style={{ flex: 1, alignItems: 'center', paddingVertical: 11, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.12)' }}>
              <Sans size={19} weight={800} color="#fff">{s.n}</Sans>
              <Sans size={10.5} color="rgba(255,255,255,.7)" style={{ marginTop: 1 }}>{s.label}</Sans>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* booked property */}
      <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
        <Sans size={13} weight={800} style={{ marginBottom: 12 }}>Booked property</Sans>
        <Pressable onPress={() => open(booked.id)}>
          <LinearGradient colors={['#04130d', '#0b3d2e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 14, borderRadius: 18, overflow: 'hidden' }}>
            <View style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(0,182,122,.25)' }} />
            <View style={{ flexDirection: 'row', gap: 13, alignItems: 'center' }}>
              <GradBox colors={booked.grad} style={{ width: 56, height: 56, borderRadius: 14 }} />
              <View style={{ flex: 1 }}>
                <Sans size={15} weight={800} color="#fff">{booked.name}</Sans>
                <Sans size={11.5} color="rgba(255,255,255,.6)" style={{ marginTop: 2 }}>Unit 1203 · Token paid</Sans>
                <View style={{ alignSelf: 'flex-start', marginTop: 7, paddingVertical: 3, paddingHorizontal: 9, borderRadius: 20, backgroundColor: 'rgba(0,182,122,.2)' }}>
                  <Sans size={10} weight={800} color={colors.emeraldNeon}>Agreement pending</Sans>
                </View>
              </View>
              <ChevronRightIcon size={18} color="rgba(255,255,255,.6)" />
            </View>
          </LinearGradient>
        </Pressable>
      </View>

      {/* saved projects */}
      <View style={{ paddingTop: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 12 }}>
          <Sans size={13} weight={800}>Saved projects</Sans>
          <Sans size={11} color={colors.muted}>{saved.length} homes</Sans>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 20 }}>
          {saved.map((p) => (
            <Pressable key={p.id} onPress={() => open(p.id)} style={{ width: 170, borderRadius: 16, overflow: 'hidden', backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}>
              <GradBox colors={p.grad} style={{ height: 96 }} />
              <View style={{ paddingHorizontal: 11, paddingVertical: 10 }}>
                <Sans size={13} weight={800}>{p.name}</Sans>
                <Sans size={10.5} color={colors.muted} style={{ marginTop: 1 }}>{p.area}</Sans>
                <Sans size={13} weight={800} color={colors.blue} style={{ marginTop: 6 }}>{fmt(p.price)}</Sans>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* menu */}
      <View style={{ paddingHorizontal: 20, paddingTop: 18, gap: 9 }}>
        {MENU.map((m) => (
          <Pressable
            key={m.label}
            onPress={() => router.push(m.href as never)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}
          >
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: m.color }} />
            </View>
            <View style={{ flex: 1 }}>
              <Sans size={13.5} weight={800}>{m.label}</Sans>
              <Sans size={11} color={colors.muted} style={{ marginTop: 1 }}>{m.sub}</Sans>
            </View>
            <ChevronRightIcon size={17} color={colors.faint} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
