import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, emiCalc, fmt, fmtC, statusBg, statusColor } from '../src/theme';
import { projectById } from '../src/data/projects';
import { useApp } from '../src/state/AppState';
import { GradBox } from '../src/components/GradBox';
import { ProgressBar, ReraBadge, Sans, Serif } from '../src/components/UI';
import {
  ArrowRightIcon, BackIcon, CalendarIcon, ChevronRightIcon, DocIcon, DownloadIcon, HeartIcon,
  PinIcon, ShareIcon, ShieldCheckIcon, StarIcon,
} from '../src/components/Icons';

const TABS = ['Overview', 'Floor plans', 'Amenities', 'Location'] as const;
type Tab = (typeof TABS)[number];

const AMENITY_TINTS = [
  { bg: 'rgba(10,77,255,.08)', dot: colors.blue },
  { bg: 'rgba(0,182,122,.1)', dot: colors.emerald },
  { bg: 'rgba(108,71,182,.09)', dot: colors.purple },
  { bg: 'rgba(224,138,43,.11)', dot: colors.amber },
];

function Card({ children, style }: { children: React.ReactNode; style?: object }) {
  return (
    <View style={[{ backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 15 }, style]}>
      {children}
    </View>
  );
}

export default function PropertyDetail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { detailId, savedIds, toggleSave } = useApp();
  const p = projectById(detailId);
  const saved = savedIds.includes(p.id);
  const [img, setImg] = useState(0);
  const [tab, setTab] = useState<Tab>('Overview');

  const emi = emiCalc(p.price * 0.8, 8.5, 20);
  const sc = statusColor(p.status);
  const sb = statusBg(p.status);

  const floorPlans = [
    { t: '2 BHK Premier', a: '742 sq ft', p: fmt(p.price) },
    { t: '3 BHK Sky Suite', a: '1,108 sq ft', p: fmt(p.price * 1.45) },
    { t: '4 BHK Penthouse', a: '1,764 sq ft', p: fmt(p.price * 2.2) },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}>
        {/* carousel */}
        <GradBox colors={p.grad} style={{ height: 368 }}>
          <LinearGradient colors={['rgba(0,0,0,.32)', 'transparent', 'transparent', 'rgba(0,0,0,.34)']} locations={[0, 0.26, 0.6, 1]} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
          <View style={{ position: 'absolute', top: insets.top + 10, left: 18, right: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Pressable onPress={() => router.back()} style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.92)', alignItems: 'center', justifyContent: 'center' }}>
              <BackIcon size={20} />
            </Pressable>
            <View style={{ flexDirection: 'row', gap: 9 }}>
              <Pressable onPress={() => toggleSave(p.id)} style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.92)', alignItems: 'center', justifyContent: 'center' }}>
                <HeartIcon size={20} color={saved ? colors.red : colors.ink} fill={saved ? colors.red : 'none'} strokeWidth={1.8} />
              </Pressable>
              <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.92)', alignItems: 'center', justifyContent: 'center' }}>
                <ShareIcon size={19} />
              </View>
            </View>
          </View>
          <View style={{ position: 'absolute', bottom: 62, left: 18 }}>
            <ReraBadge label="RERA Verified Project" />
          </View>
          <View style={{ position: 'absolute', bottom: 24, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={{ height: 6, borderRadius: 4, width: i === img ? 22 : 6, backgroundColor: i === img ? '#fff' : 'rgba(255,255,255,.5)' }} />
            ))}
          </View>
        </GradBox>

        {/* thumb strip */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 9, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 4 }}>
          {[0, 1, 2, 3].map((i) => (
            <Pressable key={i} onPress={() => setImg(i)}>
              <GradBox
                colors={p.grad}
                style={{ width: 62, height: 52, borderRadius: 11, borderWidth: 2, borderColor: i === img ? colors.blue : 'transparent', opacity: i === img ? 1 : 0.55 }}
              />
            </Pressable>
          ))}
        </ScrollView>

        {/* title block */}
        <View style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Serif style={{ fontSize: 27, lineHeight: 30 }}>{p.name}</Serif>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 }}>
                <PinIcon size={14} color={colors.muted} />
                <Sans size={13} color={colors.mutedDark}>{p.area}, {p.city}</Sans>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 11, backgroundColor: colors.ink }}>
              <StarIcon size={13} color={colors.gold} />
              <Sans size={13} weight={800} color="#fff">{p.rating}</Sans>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 7, marginTop: 13 }}>
            <View style={{ paddingVertical: 6, paddingHorizontal: 11, borderRadius: 10, backgroundColor: sb }}>
              <Sans size={11.5} weight={800} color={sc}>{p.status}</Sans>
            </View>
            <View style={{ paddingVertical: 6, paddingHorizontal: 11, borderRadius: 10, backgroundColor: colors.chipBg }}>
              <Sans size={11.5} weight={700} color={colors.slate}>{p.bhk}</Sans>
            </View>
            <View style={{ paddingVertical: 6, paddingHorizontal: 11, borderRadius: 10, backgroundColor: 'rgba(0,182,122,.1)' }}>
              <Sans size={11.5} weight={800} color={colors.emeraldDark}>{p.roi}% est. ROI</Sans>
            </View>
          </View>
        </View>

        {/* price + EMI card */}
        <LinearGradient colors={['#0b0f17', '#16213e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ marginHorizontal: 20, marginTop: 12, padding: 16, paddingHorizontal: 18, borderRadius: 20, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', top: -20, right: -10, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(10,77,255,.25)' }} />
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <View>
              <Sans size={11} weight={600} color="rgba(255,255,255,.6)" style={{ marginBottom: 3 }}>Starting price</Sans>
              <Sans size={26} weight={800} color="#fff" style={{ letterSpacing: -0.5 }}>{fmt(p.price)}</Sans>
              <Sans size={11} color="rgba(255,255,255,.55)" style={{ marginTop: 2 }}>Direct builder price · 0% brokerage</Sans>
            </View>
            <Pressable onPress={() => router.push('/loan')} style={{ alignItems: 'flex-end' }}>
              <Sans size={11} color="rgba(255,255,255,.6)">EMI from</Sans>
              <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                <Sans size={16} weight={800} color={colors.emeraldNeon}>₹{fmtC(emi)}</Sans>
                <Sans size={11} weight={600} color="rgba(255,255,255,.6)">/mo</Sans>
              </View>
              <Sans size={10} weight={700} color={colors.blueLink} style={{ textDecorationLine: 'underline' }}>Check eligibility</Sans>
            </Pressable>
          </View>
        </LinearGradient>

        {/* tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 22, paddingHorizontal: 20, paddingTop: 20 }} style={{ borderBottomWidth: 1, borderBottomColor: colors.border, marginTop: 8, flexGrow: 0 }}>
          {TABS.map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} style={{ paddingBottom: 11, borderBottomWidth: 2.5, borderBottomColor: t === tab ? colors.blue : 'transparent' }}>
              <Sans size={13.5} weight={700} color={t === tab ? colors.blue : colors.muted}>{t}</Sans>
            </Pressable>
          ))}
        </ScrollView>

        {/* OVERVIEW */}
        {tab === 'Overview' && (
          <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
            <Sans size={14} color={colors.slate} style={{ lineHeight: 22.4 }}>
              {p.name} by {p.builder} is a {p.status.toLowerCase()} development in {p.area}, offering {p.bhk} residences with
              resort-grade amenities and excellent connectivity. Possession by{' '}
              <Sans size={14} weight={700}>{p.possession}</Sans>.
            </Sans>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 11, marginTop: 16 }}>
              {[
                { k: 'Possession', v: p.possession },
                { k: 'Configurations', v: p.bhk },
                { k: 'RERA ID', v: p.rera },
                { k: 'Reviews', v: `${p.reviews} verified` },
              ].map((f) => (
                <Card key={f.k} style={{ flexBasis: '45%', flexGrow: 1, paddingVertical: 13, paddingHorizontal: 14 }}>
                  <Sans size={11} weight={600} color={colors.muted}>{f.k}</Sans>
                  <Sans size={f.k === 'RERA ID' ? 13 : 15} weight={800} style={{ marginTop: 3 }}>{f.v}</Sans>
                </Card>
              ))}
            </View>

            <Sans size={13} weight={800} style={{ marginTop: 22, marginBottom: 11 }}>Builder details</Sans>
            <Pressable onPress={() => router.push('/builder-dashboard')}>
              <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 13, padding: 14, borderRadius: 18 }}>
                <LinearGradient colors={['#0a2540', '#3b6fd4']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 50, height: 50, borderRadius: 14 }} />
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Sans size={14.5} weight={800}>{p.builder}</Sans>
                    <StarIcon size={15} color={colors.blue} />
                  </View>
                  <Sans size={11.5} color={colors.muted} style={{ marginTop: 2 }}>Verified builder · 18 projects · ★ 4.7</Sans>
                </View>
                <ChevronRightIcon size={18} color={colors.muted} />
              </Card>
            </Pressable>

            {/* trust badges */}
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
              {[
                { label: 'RERA\nVerified', color: colors.emeraldDark, bg: 'rgba(0,182,122,.07)', icon: <ShieldCheckIcon size={22} color={colors.emerald} strokeWidth={1.6} /> },
                { label: 'Clear\nTitle', color: colors.blue, bg: 'rgba(10,77,255,.06)', icon: <DocIcon size={22} color={colors.blue} /> },
                { label: 'Bank\nApproved', color: colors.purple, bg: 'rgba(108,71,182,.06)', icon: <DocIcon size={22} color={colors.purple} /> },
              ].map((b) => (
                <View key={b.label} style={{ flex: 1, alignItems: 'center', gap: 6, paddingVertical: 14, paddingHorizontal: 8, borderRadius: 15, backgroundColor: b.bg }}>
                  {b.icon}
                  <Sans size={10.5} weight={700} color={b.color} style={{ textAlign: 'center' }}>{b.label}</Sans>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* FLOOR PLANS */}
        {tab === 'Floor plans' && (
          <View style={{ paddingHorizontal: 20, paddingTop: 18, gap: 12 }}>
            {floorPlans.map((f) => (
              <Card key={f.t} style={{ flexDirection: 'row', gap: 14, padding: 13, borderRadius: 18, alignItems: 'center' }}>
                <View style={{ width: 74, height: 74, borderRadius: 13, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
                  <DocIcon size={38} color={colors.muted} />
                </View>
                <View style={{ flex: 1 }}>
                  <Sans size={15} weight={800}>{f.t}</Sans>
                  <Sans size={12} color={colors.muted} style={{ marginTop: 2 }}>{f.a} carpet area</Sans>
                  <Sans size={15} weight={800} color={colors.blue} style={{ marginTop: 8 }}>{f.p}</Sans>
                </View>
                <Pressable onPress={() => router.push('/unit-selection')} style={{ paddingVertical: 8, paddingHorizontal: 13, borderRadius: 11, backgroundColor: colors.ink }}>
                  <Sans size={11.5} weight={800} color="#fff">View units</Sans>
                </Pressable>
              </Card>
            ))}
            <Pressable
              onPress={() => router.push('/unit-selection')}
              style={{ marginTop: 2, alignItems: 'center', justifyContent: 'center', padding: 14, borderRadius: 15, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#c9d0e0' }}
            >
              <Sans size={13} weight={800} color={colors.blue}>View interactive availability →</Sans>
            </Pressable>
          </View>
        )}

        {/* AMENITIES */}
        {tab === 'Amenities' && (
          <View style={{ paddingHorizontal: 20, paddingTop: 18, flexDirection: 'row', flexWrap: 'wrap', gap: 11 }}>
            {p.amenities.map((a, i) => {
              const tint = AMENITY_TINTS[i % AMENITY_TINTS.length];
              return (
                <Card key={a} style={{ flexBasis: '45%', flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: 14 }}>
                  <View style={{ width: 30, height: 30, borderRadius: 9, backgroundColor: tint.bg, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: tint.dot }} />
                  </View>
                  <Sans size={12.5} weight={700} color={colors.inkSoft}>{a}</Sans>
                </Card>
              );
            })}
          </View>
        )}

        {/* LOCATION */}
        {tab === 'Location' && (
          <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
            <View style={{ height: 200, borderRadius: 18, overflow: 'hidden', backgroundColor: '#e3ebf5', borderWidth: 1, borderColor: colors.borderInput }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <View key={`h${i}`} style={{ position: 'absolute', top: i * 34, left: 0, right: 0, height: 1, backgroundColor: 'rgba(10,77,255,.06)' }} />
              ))}
              {Array.from({ length: 11 }).map((_, i) => (
                <View key={`v${i}`} style={{ position: 'absolute', left: i * 34, top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(10,77,255,.06)' }} />
              ))}
              <View style={{ position: 'absolute', top: '30%', left: '8%', right: '34%', height: 12, backgroundColor: 'rgba(0,182,122,.25)', borderRadius: 8, transform: [{ rotate: '-6deg' }] }} />
              <View style={{ position: 'absolute', top: '50%', left: '50%', marginLeft: -17, marginTop: -34, width: 34, height: 34, borderRadius: 17, borderBottomLeftRadius: 0, backgroundColor: colors.blue, transform: [{ rotate: '-45deg' }], alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#fff', transform: [{ rotate: '45deg' }] }} />
              </View>
            </View>
            <View style={{ gap: 9, marginTop: 14 }}>
              {[
                { k: 'Metro station', v: '1.2 km' },
                { k: 'International school', v: '2.8 km' },
                { k: 'Tech park', v: '4.5 km' },
              ].map((r) => (
                <Card key={r.k} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 11, paddingHorizontal: 13, borderRadius: 13 }}>
                  <Sans size={12.5} weight={600} color={colors.slate}>{r.k}</Sans>
                  <Sans size={12.5} weight={800}>{r.v}</Sans>
                </Card>
              ))}
            </View>
          </View>
        )}

        {/* construction tracker */}
        <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 }}>
            <Sans size={13} weight={800}>Construction progress</Sans>
            <Pressable onPress={() => router.push('/construction')} hitSlop={8}>
              <Sans size={12} weight={700} color={colors.blue}>Live updates →</Sans>
            </Pressable>
          </View>
          <Card style={{ padding: 16, borderRadius: 18 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
              <Sans size={24} weight={800}>{p.progress}%</Sans>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(0,182,122,.1)', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 }}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.emerald }} />
                <Sans size={11} weight={800} color={colors.emeraldDark}>On schedule</Sans>
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <ProgressBar pct={p.progress} height={9} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Sans size={11} weight={600} color={colors.muted}>Structure complete</Sans>
              <Sans size={11} weight={600} color={colors.muted}>Possession {p.possession}</Sans>
            </View>
          </Card>
        </View>

        {/* documents */}
        <View style={{ paddingHorizontal: 20, paddingTop: 18, gap: 9 }}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14 }}>
            <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(224,138,43,.1)', alignItems: 'center', justifyContent: 'center' }}>
              <DocIcon size={19} color={colors.amber} />
            </View>
            <View style={{ flex: 1 }}>
              <Sans size={13} weight={800}>Project brochure</Sans>
              <Sans size={11} color={colors.muted}>PDF · 8.2 MB</Sans>
            </View>
            <DownloadIcon size={18} color={colors.blue} />
          </Card>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 14 }}>
            <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(0,182,122,.1)', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheckIcon size={19} color={colors.emerald} strokeWidth={1.6} />
            </View>
            <View style={{ flex: 1 }}>
              <Sans size={13} weight={800}>RERA certificate</Sans>
              <Sans size={11} weight={600} color={colors.emeraldDark}>Verified · {p.rera}</Sans>
            </View>
            <ArrowRightIcon size={18} color={colors.blue} strokeWidth={1.8} />
          </Card>
        </View>
      </ScrollView>

      {/* sticky CTA */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 18, paddingTop: 12, paddingBottom: insets.bottom + 14, backgroundColor: 'rgba(251,251,253,.96)' }}>
        <View style={{ flexDirection: 'row', gap: 11 }}>
          <Pressable
            onPress={() => router.push('/(tabs)/visits')}
            style={({ pressed }) => ({
              flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, height: 54,
              borderRadius: 16, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.blue,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <CalendarIcon size={18} color={colors.blue} />
            <Sans size={14} weight={800} color={colors.blue}>Site Visit</Sans>
          </Pressable>
          <Pressable
            onPress={() => router.push('/unit-selection')}
            style={({ pressed }) => ({
              flex: 1.3, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, height: 54,
              borderRadius: 16, backgroundColor: colors.blue,
              shadowColor: colors.blue, shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 9,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            })}
          >
            <Sans size={14} weight={800} color="#fff">Reserve Flat</Sans>
            <ArrowRightIcon size={18} color="#fff" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
