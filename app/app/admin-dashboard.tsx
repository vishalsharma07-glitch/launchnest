import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../src/theme';
import { Sans, Serif } from '../src/components/UI';
import { CheckIcon, ChevronRightIcon, LogoutIcon, TrendUpIcon, WarnIcon } from '../src/components/Icons';

const STATS = [
  { v: '7', label: 'Pending builders', color: '#fff' },
  { v: '23', label: 'RERA to verify', color: '#fff' },
  { v: '4', label: 'Open disputes', color: colors.redSoft },
];

const BUILDERS = [
  { init: 'GH', name: 'Greenline Habitats', city: 'Pune', docs: 'RERA + GST + PAN', color: '#2f6470' },
  { init: 'OM', name: 'Omkara Estates', city: 'Hyderabad', docs: 'RERA + PAN', color: '#574b7a' },
  { init: 'NB', name: 'Nirvaan Buildcon', city: 'Mumbai', docs: 'RERA + GST + PAN', color: '#8a5530' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgDark }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}>
      {/* header */}
      <LinearGradient colors={['#1a1230', colors.bgDark]} start={{ x: 0.2, y: 0 }} end={{ x: 0.6, y: 1 }} style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.red }} />
              <Sans size={11} weight={800} color={colors.redSoft} style={{ letterSpacing: 0.5 }}>ADMIN CONSOLE</Sans>
            </View>
            <Serif style={{ fontSize: 24, color: '#fff', marginTop: 4 }}>Platform control</Serif>
          </View>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.07)', alignItems: 'center', justifyContent: 'center' }}>
            <LogoutIcon size={19} color="#fff" />
          </Pressable>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
          {STATS.map((s) => (
            <View key={s.label} style={{ flex: 1, padding: 13, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,.08)' }}>
              <Sans size={22} weight={800} color={s.color}>{s.v}</Sans>
              <Sans size={10} color="rgba(255,255,255,.55)" style={{ marginTop: 2 }}>{s.label}</Sans>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* builder approvals */}
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Sans size={13} weight={800} color="#fff">Builder approvals</Sans>
          <Sans size={11} weight={700} color={colors.blueLink}>7 pending</Sans>
        </View>
        <View style={{ gap: 10 }}>
          {BUILDERS.map((b) => (
            <View key={b.name} style={{ padding: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,.07)' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: b.color, alignItems: 'center', justifyContent: 'center' }}>
                  <Sans size={13} weight={800} color="#fff">{b.init}</Sans>
                </View>
                <View style={{ flex: 1 }}>
                  <Sans size={14} weight={800} color="#fff">{b.name}</Sans>
                  <Sans size={11} color="rgba(255,255,255,.5)">{b.city} · {b.docs} submitted</Sans>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 9 }}>
                <View style={{ flex: 1, height: 40, borderRadius: 12, backgroundColor: colors.emerald, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                  <CheckIcon size={15} color="#fff" />
                  <Sans size={12.5} weight={800} color="#fff">Approve</Sans>
                </View>
                <View style={{ flex: 1, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.08)', alignItems: 'center', justifyContent: 'center' }}>
                  <Sans size={12.5} weight={800} color="#fff">Review docs</Sans>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* commissions + disputes */}
      <View style={{ paddingHorizontal: 22, paddingTop: 16, gap: 11 }}>
        <LinearGradient colors={['#0a4dff', '#0833b0']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ padding: 16, borderRadius: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Sans size={11} color="rgba(255,255,255,.7)">Commission this month</Sans>
              <Sans size={26} weight={800} color="#fff" style={{ marginTop: 4 }}>₹1.84 Cr</Sans>
            </View>
            <TrendUpIcon size={36} color={colors.mintOnDark} />
          </View>
        </LinearGradient>
        <View style={{ paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18, backgroundColor: 'rgba(255,77,109,.1)', borderWidth: 1, borderColor: 'rgba(255,77,109,.2)', flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,77,109,.18)', alignItems: 'center', justifyContent: 'center' }}>
            <WarnIcon size={20} color={colors.redSoft} />
          </View>
          <View style={{ flex: 1 }}>
            <Sans size={13.5} weight={800} color="#fff">4 open disputes</Sans>
            <Sans size={11} color="rgba(255,255,255,.55)">2 need escalation review</Sans>
          </View>
          <ChevronRightIcon size={18} color="#fff" />
        </View>
      </View>
    </ScrollView>
  );
}
