import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmtC } from '../src/theme';
import { projectById, unitBreakdown } from '../src/data/projects';
import { useApp } from '../src/state/AppState';
import { GradBox } from '../src/components/GradBox';
import { Sans, Serif } from '../src/components/UI';
import { ArrowRightIcon, BackIcon, CheckCircleIcon, CheckIcon, PlusIcon, ShieldCheckIcon } from '../src/components/Icons';

const STEP_NAMES = ['Confirm unit', 'KYC', 'Documents', 'Token payment', 'Done'];

function Card({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[{ backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 15 }, style]}>{children}</View>;
}

function Confirmation({ unitNum, projectName, builder, token }: { unitNum: number; projectName: string; builder: string; token: string }) {
  const pop = useRef(new Animated.Value(0)).current;
  const ring = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, tension: 50, friction: 6 }).start();
    Animated.loop(Animated.timing(ring, { toValue: 1, duration: 2000, easing: Easing.out(Easing.ease), useNativeDriver: true })).start();
  }, [pop, ring]);

  return (
    <View style={{ alignItems: 'center', paddingVertical: 30, paddingHorizontal: 10 }}>
      <View style={{ width: 96, height: 96, marginBottom: 22, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={{
            position: 'absolute', width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(0,182,122,.14)',
            opacity: ring.interpolate({ inputRange: [0, 0.7, 1], outputRange: [0.55, 0.1, 0] }),
            transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] }) }],
          }}
        />
        <Animated.View style={{ opacity: pop, transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }] }}>
          <LinearGradient colors={['#00d68a', '#00a86b']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center' }}>
            <CheckIcon size={48} color="#fff" strokeWidth={2.6} />
          </LinearGradient>
        </Animated.View>
      </View>
      <Serif style={{ fontSize: 26 }}>Flat reserved!</Serif>
      <Sans size={14} color={colors.mutedDark} style={{ marginTop: 8, lineHeight: 21, textAlign: 'center' }}>
        Unit {unitNum} at {projectName} is reserved in your name. Booking ID{' '}
        <Sans size={14} weight={800}>#LN-48217</Sans>
      </Sans>
      <Card style={{ alignSelf: 'stretch', marginTop: 22, padding: 16, borderRadius: 18 }}>
        {[
          { k: 'Token paid', v: token },
          { k: 'Builder', v: builder },
          { k: 'Next step', v: 'Agreement signing', blue: true },
        ].map((r, i) => (
          <View key={r.k} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: i < 2 ? 10 : 0 }}>
            <Sans size={12} color={colors.muted}>{r.k}</Sans>
            <Sans size={13} weight={800} color={r.blue ? colors.blue : colors.ink}>{r.v}</Sans>
          </View>
        ))}
      </Card>
    </View>
  );
}

export default function Booking() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { detailId, selectedUnit } = useApp();
  const p = projectById(detailId);
  const unit = selectedUnit ?? { num: 1203, floor: 12, col: 'C', st: 'available' as const, price: 18900000 };
  const bd = unitBreakdown(unit.price);
  const token = `₹${fmtC(bd.token)}`;
  const [step, setStep] = useState(0);

  const ctaLabel =
    step === 0 ? 'Confirm & continue' : step === 1 ? 'Verify & continue' : step === 2 ? 'Continue to payment' : step === 3 ? `Pay ${token} token` : 'View my booking';

  const onCta = () => {
    if (step < 4) setStep(step + 1);
    else router.replace('/(tabs)/profile');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* header + stepper */}
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 16, backgroundColor: 'rgba(251,251,253,.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(11,30,80,.05)', zIndex: 5 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 16 }}>
          <Pressable
            onPress={() => (step > 0 && step < 4 ? setStep(step - 1) : router.back())}
            style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.borderInput, alignItems: 'center', justifyContent: 'center' }}
          >
            <BackIcon size={19} />
          </Pressable>
          <View>
            <Serif style={{ fontSize: 19 }}>Book your flat</Serif>
            <Sans size={11.5} color={colors.muted}>{p.name} · {STEP_NAMES[step]}</Sans>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {STEP_NAMES.map((_, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', flex: i < STEP_NAMES.length - 1 ? 1 : 0 }}>
                <View
                  style={{
                    width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: done ? colors.emerald : active ? colors.blue : '#fff',
                    borderWidth: done || active ? 0 : 1.5, borderColor: '#e0e4ee',
                  }}
                >
                  {done ? <CheckIcon size={13} color="#fff" strokeWidth={2.6} /> : (
                    <Sans size={12} weight={800} color={active ? '#fff' : colors.muted}>{i + 1}</Sans>
                  )}
                </View>
                {i < STEP_NAMES.length - 1 && (
                  <View style={{ flex: 1, height: 2.5, borderRadius: 2, backgroundColor: done ? colors.emerald : '#e6e9f0', marginHorizontal: 4 }} />
                )}
              </View>
            );
          })}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 22, paddingBottom: 120 + insets.bottom }}>
        {step === 0 && (
          <View>
            <Serif style={{ fontSize: 22, marginBottom: 4 }}>Confirm your unit</Serif>
            <Sans size={13} color={colors.muted} style={{ marginBottom: 18 }}>Review before you reserve.</Sans>
            <Card style={{ flexDirection: 'row', gap: 13, padding: 14, borderRadius: 18 }}>
              <GradBox colors={p.grad} style={{ width: 70, height: 70, borderRadius: 14 }} />
              <View style={{ flex: 1 }}>
                <Sans size={15} weight={800}>{p.name}</Sans>
                <Sans size={12} color={colors.muted} style={{ marginTop: 2 }}>Unit {unit.num} · Floor {unit.floor} · Tower A</Sans>
                <Sans size={15} weight={800} color={colors.blue} style={{ marginTop: 8 }}>₹{fmtC(bd.total)}</Sans>
              </View>
            </Card>
            <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 9, padding: 13, borderRadius: 14, backgroundColor: 'rgba(0,182,122,.07)' }}>
              <ShieldCheckIcon size={20} color={colors.emerald} strokeWidth={1.6} />
              <Sans size={12} weight={700} color={colors.emeraldDark}>Price locked for 72 hours after token payment</Sans>
            </View>
          </View>
        )}

        {step === 1 && (
          <View>
            <Serif style={{ fontSize: 22, marginBottom: 4 }}>KYC verification</Serif>
            <Sans size={13} color={colors.muted} style={{ marginBottom: 18 }}>Required by RERA for direct bookings.</Sans>
            <View style={{ gap: 12 }}>
              <View>
                <Sans size={11} weight={800} color={colors.mutedDark} style={{ marginBottom: 7 }}>FULL NAME (as per PAN)</Sans>
                <View style={{ height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: colors.borderInput, backgroundColor: '#fff', justifyContent: 'center', paddingHorizontal: 15 }}>
                  <Sans size={14} weight={600}>Rahul Sharma</Sans>
                </View>
              </View>
              <View>
                <Sans size={11} weight={800} color={colors.mutedDark} style={{ marginBottom: 7 }}>PAN NUMBER</Sans>
                <View style={{ height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: colors.borderInput, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 }}>
                  <Sans size={14} weight={600} style={{ letterSpacing: 1 }}>ABCPS••••K</Sans>
                  <CheckCircleIcon size={20} />
                </View>
              </View>
              <View>
                <Sans size={11} weight={800} color={colors.mutedDark} style={{ marginBottom: 7 }}>AADHAAR (OTP verified)</Sans>
                <View style={{ height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: colors.emerald, backgroundColor: 'rgba(0,182,122,.05)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 }}>
                  <Sans size={14} weight={600} style={{ letterSpacing: 1 }}>XXXX XXXX 4821</Sans>
                  <Sans size={11} weight={800} color={colors.emeraldDark}>Verified</Sans>
                </View>
              </View>
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Serif style={{ fontSize: 22, marginBottom: 4 }}>Upload documents</Serif>
            <Sans size={13} color={colors.muted} style={{ marginBottom: 18 }}>Securely stored & shared only with the builder.</Sans>
            <View style={{ gap: 11 }}>
              {[
                { t: 'Address proof', s: 'Uploaded · aadhaar.pdf', done: true },
                { t: 'Income proof', s: 'Uploaded · salary-slip.pdf', done: true },
              ].map((d) => (
                <Card key={d.t} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                  <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(0,182,122,.1)', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircleIcon size={18} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Sans size={13} weight={800}>{d.t}</Sans>
                    <Sans size={11} weight={600} color={colors.emeraldDark}>{d.s}</Sans>
                  </View>
                </Card>
              ))}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 15, backgroundColor: '#fff', borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#c9d0e0' }}>
                <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
                  <PlusIcon size={18} color={colors.muted} />
                </View>
                <View style={{ flex: 1 }}>
                  <Sans size={13} weight={800}>Bank statement</Sans>
                  <Sans size={11} color={colors.muted}>Optional · for loan</Sans>
                </View>
                <Sans size={12} weight={800} color={colors.blue}>Add</Sans>
              </View>
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Serif style={{ fontSize: 22, marginBottom: 4 }}>Token payment</Serif>
            <Sans size={13} color={colors.muted} style={{ marginBottom: 18 }}>Paid directly to {p.builder}'s RERA escrow.</Sans>
            <LinearGradient colors={['#0b0f17', '#16213e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 18, borderRadius: 18, alignItems: 'center', marginBottom: 14 }}>
              <Sans size={12} color="rgba(255,255,255,.6)">Token amount</Sans>
              <Sans size={34} weight={800} color="#fff" style={{ marginTop: 4 }}>{token}</Sans>
              <Sans size={11} color="rgba(255,255,255,.5)" style={{ marginTop: 4 }}>5% of unit value · refundable per RERA</Sans>
            </LinearGradient>
            <View style={{ gap: 9 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.blue }}>
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: 'rgba(10,77,255,.1)', alignItems: 'center', justifyContent: 'center' }}>
                  <Sans size={13} weight={800} color={colors.blue}>₹</Sans>
                </View>
                <Sans size={13} weight={800} style={{ flex: 1 }}>UPI / Netbanking</Sans>
                <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 5, borderColor: colors.blue }} />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}>
                <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.chipBg, alignItems: 'center', justifyContent: 'center' }}>
                  <Sans size={13} weight={800} color={colors.muted}>💳</Sans>
                </View>
                <Sans size={13} weight={800} style={{ flex: 1 }}>Credit / Debit card</Sans>
                <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: '#d6dae4' }} />
              </View>
            </View>
          </View>
        )}

        {step === 4 && <Confirmation unitNum={unit.num} projectName={p.name} builder={p.builder} token={token} />}
      </ScrollView>

      {/* CTA */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 18, paddingTop: 12, paddingBottom: insets.bottom + 14, backgroundColor: 'rgba(251,251,253,.96)' }}>
        <Pressable
          onPress={onCta}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 56,
            borderRadius: 16, backgroundColor: step === 4 ? colors.emerald : colors.blue,
            shadowColor: colors.blue, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 9,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <Sans size={15} weight={800} color="#fff">{ctaLabel}</Sans>
          {step < 4 && <ArrowRightIcon size={18} color="#fff" />}
        </Pressable>
      </View>
    </View>
  );
}
