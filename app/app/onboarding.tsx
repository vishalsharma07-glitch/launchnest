import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../src/theme';
import { ArrowRightIcon, CheckIcon, PinIcon, ShieldCheckIcon, StarIcon } from '../src/components/Icons';
import { ProgressBar, Sans, Serif } from '../src/components/UI';

/** Gentle vertical bob, mirroring the prototype's floaty/floaty2 keyframes. */
function Floaty({ children, amplitude = 9, duration = 5000, style }: {
  children: React.ReactNode; amplitude?: number; duration?: number; style?: object;
}) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: duration / 2, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: duration / 2, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    ).start();
  }, [duration, v]);
  return (
    <Animated.View style={[style, { transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -amplitude] }) }] }]}>
      {children}
    </Animated.View>
  );
}

const GLASS = {
  backgroundColor: 'rgba(255,255,255,.16)',
  borderWidth: 1,
  borderColor: 'rgba(255,255,255,.28)',
} as const;

function StageRera() {
  return (
    <LinearGradient colors={['#1a3fd6', '#0a2bb0', '#06165f']} locations={[0, 0.45, 1]} style={{ flex: 1 }}>
      <Floaty style={{ position: 'absolute', top: 74, left: 34 }} amplitude={9}>
        <LinearGradient
          colors={['#0a2540', '#3b6fd4']}
          start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }}
          style={{ width: 184, height: 230, borderRadius: 24 }}
        />
      </Floaty>
      <Floaty style={{ position: 'absolute', top: 150, right: 28 }} amplitude={-7} duration={5500}>
        <View style={{ width: 200, padding: 14, borderRadius: 18, ...GLASS }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <View style={{ width: 30, height: 30, borderRadius: 9, backgroundColor: colors.emerald, alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheckIcon size={17} color="#fff" strokeWidth={1.8} />
            </View>
            <View>
              <Sans size={12} weight={800} color="#fff">RERA Approved</Sans>
              <Sans size={10} color="rgba(255,255,255,.7)">P51800012345</Sans>
            </View>
          </View>
          <View style={{ height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,.28)', marginBottom: 6 }} />
          <View style={{ height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,.18)', width: '70%' }} />
        </View>
      </Floaty>
      <Floaty style={{ position: 'absolute', bottom: 34, left: 40 }} amplitude={9} duration={6000}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 7, paddingHorizontal: 13, borderRadius: 30, ...GLASS, borderColor: 'rgba(255,255,255,.25)' }}>
          <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#00ffb0' }} />
          <Sans size={11} weight={700} color="#fff">12,400+ verified projects</Sans>
        </View>
      </Floaty>
    </LinearGradient>
  );
}

function StageDirect() {
  const { width } = useWindowDimensions();
  return (
    <LinearGradient colors={['#0f8a63', '#067a52', '#04412f']} locations={[0, 0.45, 1]} style={{ flex: 1 }}>
      {/* centered via left offset, not transform — the prototype's float bug fix */}
      <Floaty style={{ position: 'absolute', top: 90, left: width / 2 - 114 }} amplitude={9}>
        <View style={{ width: 228, padding: 16, borderRadius: 22, backgroundColor: 'rgba(255,255,255,.95)' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <LinearGradient colors={['#0a2540', '#3b6fd4']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 40, height: 40, borderRadius: 12 }} />
            <View style={{ flex: 1 }}>
              <Sans size={13} weight={800}>Auric Developers</Sans>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <StarIcon size={11} color={colors.emerald} />
                <Sans size={10} weight={700} color={colors.emerald}>Verified builder</Sans>
              </View>
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 12, borderRadius: 13, backgroundColor: '#f3f5fa', marginBottom: 8 }}>
            <Sans size={11} weight={600} color={colors.mutedDark}>Direct price</Sans>
            <Sans size={14} weight={800}>₹2.4 Cr</Sans>
          </View>
          <View style={{ alignItems: 'center', paddingVertical: 10, borderRadius: 13, backgroundColor: colors.blue }}>
            <Sans size={12} weight={800} color="#fff">Reserve flat — 0% brokerage</Sans>
          </View>
        </View>
      </Floaty>
      <Floaty style={{ position: 'absolute', bottom: 30, right: 30 }} amplitude={-7} duration={5500}>
        <View style={{ width: 54, height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center', ...GLASS }}>
          <PinIcon size={26} color="#fff" />
        </View>
      </Floaty>
    </LinearGradient>
  );
}

function StageTrack() {
  return (
    <LinearGradient colors={['#3f2a5e', '#2a1c44', '#160e29']} locations={[0, 0.5, 1]} style={{ flex: 1 }}>
      <Floaty style={{ position: 'absolute', top: 80, left: 30, right: 30 }} amplitude={9}>
        <View style={{ padding: 16, borderRadius: 22, backgroundColor: 'rgba(255,255,255,.95)' }}>
          <Sans size={12} weight={800} style={{ marginBottom: 12 }}>Construction progress</Sans>
          {[
            { label: 'Foundation & structure', done: true },
            { label: 'Brickwork — 14th floor', done: true },
            { label: 'Finishing & handover', done: false },
          ].map((m) => (
            <View key={m.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              {m.done ? (
                <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: colors.emerald, alignItems: 'center', justifyContent: 'center' }}>
                  <CheckIcon size={13} color="#fff" strokeWidth={2.4} />
                </View>
              ) : (
                <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#d6dae4' }} />
              )}
              <Sans size={11} weight={600} color={m.done ? colors.ink : colors.muted}>{m.label}</Sans>
            </View>
          ))}
          <View style={{ flexDirection: 'row', marginTop: 4 }}>
            <ProgressBar pct={62} height={8} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 }}>
            <Sans size={10} weight={600} color={colors.mutedDark}>62% complete</Sans>
            <Sans size={10} weight={700} color={colors.blue}>On schedule</Sans>
          </View>
        </View>
      </Floaty>
      <Floaty style={{ position: 'absolute', bottom: 30, left: 34, flexDirection: 'row', gap: 8 }} amplitude={-7} duration={5500}>
        <LinearGradient colors={['#3b6fd4', '#0a2540']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 46, height: 46, borderRadius: 13 }} />
        <LinearGradient colors={['#86c9d6', '#2f6470']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 46, height: 46, borderRadius: 13, marginLeft: 8 }} />
      </Floaty>
    </LinearGradient>
  );
}

const STEPS = [
  {
    stage: StageRera,
    accent: colors.blue,
    title: ['Find ', 'RERA-approved', ' projects you can trust'],
    body: 'Every listing is verified against the official RERA registry — no fake inventory, no surprises.',
  },
  {
    stage: StageDirect,
    accent: colors.emerald,
    title: ['Book ', 'directly', ' from builders'],
    body: 'Transparent pricing, zero brokerage. Reserve your flat and pay a token straight to the developer.',
  },
  {
    stage: StageTrack,
    accent: colors.purple,
    title: ['Track ', 'construction', ' & paperwork live'],
    body: 'Follow milestones, site photos and document status from booking to handover — all in one place.',
  },
];

export default function Onboarding() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const s = STEPS[step];
  const Stage = s.stage;
  const last = step === 2;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ height: 474, borderBottomLeftRadius: 38, borderBottomRightRadius: 38, overflow: 'hidden' }}>
        <Stage />
      </View>
      <View style={{ flex: 1, paddingHorizontal: 30, paddingTop: 30, paddingBottom: 28 + insets.bottom }}>
        <Serif style={{ fontSize: 31, lineHeight: 35 }}>
          {s.title[0]}
          <Serif italic style={{ fontSize: 31, color: s.accent }}>{s.title[1]}</Serif>
          {s.title[2]}
        </Serif>
        <Sans size={14.5} color={colors.mutedDark} style={{ lineHeight: 22.5, marginTop: 14 }}>{s.body}</Sans>
        <View style={{ flex: 1 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
          <View style={{ flexDirection: 'row', gap: 7 }}>
            {STEPS.map((_, i) => (
              <View
                key={i}
                style={{ height: 7, borderRadius: 4, width: i === step ? 26 : 7, backgroundColor: i === step ? colors.blue : '#dfe3ec' }}
              />
            ))}
          </View>
          <Pressable onPress={() => router.replace('/login')} hitSlop={8} style={{ padding: 8 }}>
            <Sans size={13} weight={700} color={colors.muted}>Skip</Sans>
          </Pressable>
        </View>
        <Pressable
          onPress={() => (last ? router.replace('/login') : setStep(step + 1))}
          style={({ pressed }) => ({
            marginTop: 18, height: 56, borderRadius: 18, backgroundColor: colors.blue,
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            shadowColor: colors.blue, shadowOpacity: 0.5, shadowRadius: 18, shadowOffset: { width: 0, height: 12 },
            elevation: 8,
            transform: [{ scale: pressed ? 0.97 : 1 }],
          })}
        >
          <Sans size={15.5} weight={800} color="#fff">{last ? 'Get started' : 'Continue'}</Sans>
          <ArrowRightIcon size={19} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}
