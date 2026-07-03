import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmt } from '../src/theme';
import { useApp } from '../src/state/AppState';
import { Sans } from '../src/components/UI';
import { LogoutIcon, PlusIcon, ShieldCheckIcon, StarIcon } from '../src/components/Icons';

const KPIS = [
  { k: 'Bookings this month', v: '38', s: '▲ 22% vs last', sc: colors.mintOnDark, hero: true },
  { k: 'Booking value', v: '₹96 Cr', s: '▲ 14% vs last', sc: colors.mintOnDark },
  { k: 'Active leads', v: '214', s: '42 hot', sc: '#ffb86b' },
  { k: 'Site visits', v: '57', s: 'this week', sc: 'rgba(255,255,255,.45)' },
];

const CHART = [
  { m: 'Jan', h: 38 }, { m: 'Feb', h: 52 }, { m: 'Mar', h: 44 }, { m: 'Apr', h: 66 },
  { m: 'May', h: 58 }, { m: 'Jun', h: 78 }, { m: 'Jul', h: 96 },
];

const INVENTORY = [
  { tower: 'Tower A · 2 BHK', left: 12, total: 56, price: '₹1.9 Cr', pace: 'Selling fast · 6/wk', paceColor: colors.mintOnDark },
  { tower: 'Tower B · 3 BHK', left: 28, total: 64, price: '₹2.6 Cr', pace: 'Steady · 3/wk', paceColor: 'rgba(255,255,255,.6)' },
  { tower: 'Tower C · 4 BHK', left: 18, total: 24, price: '₹4.1 Cr', pace: 'Slow · consider offer', paceColor: '#ffb86b' },
];

const FUNNEL = [
  { n: '486', label: 'Enquiries', color: '#fff' },
  { n: '124', label: 'Visits', color: colors.blueLink },
  { n: '61', label: 'Negotiating', color: '#ffb86b' },
  { n: '38', label: 'Booked', color: '#00d492' },
];

const LEADS = [
  { init: 'AK', name: 'Ananya Krishnan', proj: '3 BHK Tower B', time: 'waiting 2h', stage: 'Hot', color: '#ff7a90' },
  { init: 'RJ', name: 'Rohit Jain', proj: '2 BHK Tower A', time: 'visits Sat 11 am', stage: 'Visit', color: colors.blueLink },
  { init: 'SM', name: 'Sneha Mehta', proj: '4 BHK Tower C', time: 'asked for price break-up', stage: 'Negotiating', color: '#ffb86b' },
  { init: 'VP', name: 'Vikram Patel', proj: '3 BHK Tower B', time: 'loan docs shared', stage: 'Closing', color: '#00d492' },
];

const glass = { backgroundColor: 'rgba(255,255,255,.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,.08)' } as const;

export default function BuilderDashboard() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { uploads } = useApp();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bgDark }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}>
      {/* header */}
      <LinearGradient colors={['#16213e', colors.bgDark]} start={{ x: 0.8, y: 0 }} end={{ x: 0.3, y: 1 }} style={{ paddingTop: insets.top + 14, paddingHorizontal: 22, paddingBottom: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11, flex: 1, minWidth: 0 }}>
            <LinearGradient colors={['#0a2540', '#3b6fd4']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }}>
              <Sans size={15} weight={800} color="#fff">AD</Sans>
            </LinearGradient>
            <View style={{ minWidth: 0 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Sans size={15} weight={800} color="#fff">Auric Developers</Sans>
                <StarIcon size={14} color={colors.blue} />
              </View>
              <Sans size={11} color="rgba(255,255,255,.5)">RERA-registered · Selling on LaunchNest since 2021</Sans>
            </View>
          </View>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.07)', alignItems: 'center', justifyContent: 'center' }}>
            <LogoutIcon size={19} color="#fff" />
          </Pressable>
        </View>

        {/* KPI grid */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginTop: 18 }}>
          {KPIS.map((kpi) =>
            kpi.hero ? (
              <LinearGradient key={kpi.k} colors={['#0a4dff', '#0833b0']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ flexBasis: '45%', flexGrow: 1, padding: 15, borderRadius: 18 }}>
                <Sans size={11} color="rgba(255,255,255,.7)">{kpi.k}</Sans>
                <Sans size={27} weight={800} color="#fff" style={{ marginTop: 5 }}>{kpi.v}</Sans>
                <Sans size={11} weight={700} color={kpi.sc} style={{ marginTop: 2 }}>{kpi.s}</Sans>
              </LinearGradient>
            ) : (
              <View key={kpi.k} style={{ flexBasis: '45%', flexGrow: 1, padding: 15, borderRadius: 18, ...glass }}>
                <Sans size={11} color="rgba(255,255,255,.6)">{kpi.k}</Sans>
                <Sans size={27} weight={800} color="#fff" style={{ marginTop: 5 }}>{kpi.v}</Sans>
                <Sans size={11} weight={700} color={kpi.sc} style={{ marginTop: 2 }}>{kpi.s}</Sans>
              </View>
            ),
          )}
        </View>
      </LinearGradient>

      {/* escrow payout */}
      <View style={{ paddingHorizontal: 22, paddingTop: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 18, backgroundColor: 'rgba(0,182,122,.1)', borderWidth: 1, borderColor: 'rgba(0,182,122,.25)' }}>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0,182,122,.2)', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheckIcon size={19} color="#00d492" strokeWidth={1.8} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Sans size={13} weight={800} color="#fff">₹4.2 Cr releasing from escrow</Sans>
            <Sans size={11} color="rgba(255,255,255,.55)" style={{ marginTop: 2 }}>11 token payments clear on Jul 4 · zero disputes</Sans>
          </View>
          <Sans size={11} weight={800} color="#00d492">Details</Sans>
        </View>
      </View>

      {/* bookings trend chart */}
      <View style={{ paddingHorizontal: 22, paddingTop: 14 }}>
        <View style={{ padding: 16, borderRadius: 18, backgroundColor: 'rgba(255,255,255,.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,.07)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Sans size={13} weight={800} color="#fff">Bookings trend</Sans>
            <Sans size={11} color="rgba(255,255,255,.45)">Last 7 months</Sans>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 96 }}>
            {CHART.map((b, i) => (
              <View key={b.m} style={{ flex: 1, alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <View
                  style={{
                    width: '100%', height: `${b.h}%`, borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomLeftRadius: 3, borderBottomRightRadius: 3,
                    backgroundColor: i === CHART.length - 1 ? colors.blue : 'rgba(91,140,255,.35)',
                  }}
                />
                <Sans size={9} weight={700} color="rgba(255,255,255,.4)">{b.m}</Sans>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* quick actions */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 22, paddingTop: 14 }}>
        <Pressable
          onPress={() => router.push('/upload-project')}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 11, paddingHorizontal: 15,
            borderRadius: 14, backgroundColor: colors.blue, transform: [{ scale: pressed ? 0.97 : 1 }],
          })}
        >
          <PlusIcon size={16} color="#fff" />
          <Sans size={12.5} weight={800} color="#fff">Upload project</Sans>
        </Pressable>
        {['Manage inventory', 'Run an offer', 'Visit slots'].map((a) => (
          <View key={a} style={{ justifyContent: 'center', paddingVertical: 11, paddingHorizontal: 15, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.07)' }}>
            <Sans size={12.5} weight={800} color="#fff">{a}</Sans>
          </View>
        ))}
      </ScrollView>

      {/* submitted projects */}
      {uploads.length > 0 && (
        <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
          <Sans size={13} weight={800} color="#fff" style={{ marginBottom: 12 }}>Your submissions</Sans>
          <View style={{ gap: 10 }}>
            {uploads.map((u) => (
              <View key={u.rera + u.name} style={{ padding: 14, borderRadius: 16, backgroundColor: 'rgba(255,255,255,.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,.07)' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Sans size={14} weight={800} color="#fff">{u.name}</Sans>
                  <View
                    style={{
                      paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20,
                      backgroundColor: u.reraStatus === 'verified' ? 'rgba(0,182,122,.15)' : 'rgba(255,176,32,.13)',
                    }}
                  >
                    <Sans size={10} weight={800} color={u.reraStatus === 'verified' ? '#00d492' : '#ffb86b'}>
                      {u.reraStatus === 'verified' ? 'RERA verified · in review' : 'Awaiting RERA check'}
                    </Sans>
                  </View>
                </View>
                <Sans size={11} color="rgba(255,255,255,.5)" style={{ marginTop: 3 }}>
                  {u.area}, {u.city} · {u.bhk} · {u.units} units · from {fmt(u.price)}
                </Sans>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* live inventory */}
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <Sans size={13} weight={800} color="#fff">Live inventory · Meridian Skyline</Sans>
          <Sans size={11} color="rgba(255,255,255,.45)">58 units unsold</Sans>
        </View>
        <View style={{ gap: 10 }}>
          {INVENTORY.map((t) => {
            const pct = Math.round(((t.total - t.left) / t.total) * 100);
            return (
              <View key={t.tower} style={{ paddingVertical: 13, paddingHorizontal: 15, borderRadius: 15, ...glass, borderColor: 'rgba(255,255,255,.07)', backgroundColor: 'rgba(255,255,255,.05)' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }}>
                  <Sans size={13} weight={800} color="#fff">{t.tower}</Sans>
                  <Sans size={11} color="rgba(255,255,255,.55)">{t.left} left of {t.total}</Sans>
                </View>
                <View style={{ height: 7, borderRadius: 5, backgroundColor: 'rgba(255,255,255,.1)', overflow: 'hidden' }}>
                  <LinearGradient colors={[colors.emerald, colors.blue]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${pct}%`, height: '100%', borderRadius: 5 }} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <Sans size={11} color="rgba(255,255,255,.5)">{t.price} avg ticket</Sans>
                  <Sans size={11} weight={700} color={t.paceColor}>{t.pace}</Sans>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* lead pipeline funnel */}
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Sans size={13} weight={800} color="#fff">Lead pipeline</Sans>
          <Sans size={11} color="rgba(255,255,255,.45)">30 days</Sans>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {FUNNEL.map((f) => (
            <View key={f.label} style={{ flex: 1, paddingVertical: 11, paddingHorizontal: 8, borderRadius: 14, alignItems: 'center', ...glass, backgroundColor: 'rgba(255,255,255,.05)', borderColor: 'rgba(255,255,255,.07)' }}>
              <Sans size={19} weight={800} color={f.color}>{f.n}</Sans>
              <Sans size={9.5} weight={700} color="rgba(255,255,255,.5)" style={{ marginTop: 2 }}>{f.label}</Sans>
            </View>
          ))}
        </View>
      </View>

      {/* needs a reply */}
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Sans size={13} weight={800} color="#fff">Needs a reply</Sans>
          <Sans size={11} weight={700} color={colors.blueLink}>View all</Sans>
        </View>
        <View style={{ gap: 9 }}>
          {LEADS.map((l) => (
            <View key={l.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 15, backgroundColor: 'rgba(255,255,255,.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,.07)' }}>
              <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: l.color, alignItems: 'center', justifyContent: 'center' }}>
                <Sans size={12} weight={800} color="#fff">{l.init}</Sans>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Sans size={13.5} weight={800} color="#fff">{l.name}</Sans>
                <Sans size={11} color="rgba(255,255,255,.5)">{l.proj} · {l.time}</Sans>
              </View>
              <View style={{ paddingVertical: 5, paddingHorizontal: 10, borderRadius: 20, backgroundColor: 'rgba(255,255,255,.08)' }}>
                <Sans size={10.5} weight={800} color={l.color}>{l.stage}</Sans>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
