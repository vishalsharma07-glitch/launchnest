import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { colors, emiCalc, fmt, fmtC, loanFromEmi } from '../src/theme';
import { Sans, Serif } from '../src/components/UI';
import { BackIcon, BankIcon } from '../src/components/Icons';

const TENURES = [10, 15, 20, 25, 30];
const BANKS = [
  { bank: 'HDFC Home Loans', rate: 8.4, logo: '#004C8F' },
  { bank: 'State Bank of India', rate: 8.5, logo: '#22409A' },
  { bank: 'ICICI Bank', rate: 8.65, logo: '#AE282E' },
  { bank: 'Axis Bank', rate: 8.75, logo: '#97144D' },
];
const INCOME_MIN = 40000;
const INCOME_MAX = 500000;

/** Half-donut gauge, filled proportionally like the prototype's conic meter. */
function Gauge({ pct, color }: { pct: number; color: string }) {
  const W = 180, R = 76, SW = 14;
  const cx = W / 2, cy = 90;
  const angle = Math.PI * (pct / 100);
  const x = cx - R * Math.cos(angle);
  const y = cy - R * Math.sin(angle);
  return (
    <Svg width={W} height={98} viewBox={`0 0 ${W} 98`}>
      <Path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} stroke="rgba(255,255,255,.12)" strokeWidth={SW} strokeLinecap="round" fill="none" />
      {pct > 1 && (
        // sweep never exceeds 180°, so the large-arc flag stays 0
        <Path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${x} ${y}`} stroke={color} strokeWidth={SW} strokeLinecap="round" fill="none" />
      )}
    </Svg>
  );
}

/** Dependency-free slider: drag or tap along the track. */
function IncomeSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [w, setW] = useState(1);
  const pct = (value - INCOME_MIN) / (INCOME_MAX - INCOME_MIN);
  const setFromX = (x: number) => {
    const f = Math.max(0, Math.min(1, x / w));
    onChange(Math.round((INCOME_MIN + f * (INCOME_MAX - INCOME_MIN)) / 5000) * 5000);
  };
  return (
    <View
      onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={(e) => setFromX(e.nativeEvent.locationX)}
      onResponderMove={(e) => setFromX(e.nativeEvent.locationX)}
      style={{ height: 34, justifyContent: 'center' }}
    >
      <View style={{ height: 6, borderRadius: 5, backgroundColor: colors.borderInput, overflow: 'hidden' }}>
        <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: colors.blue }} />
      </View>
      <View
        style={{
          position: 'absolute', left: pct * w - 11, width: 22, height: 22, borderRadius: 11,
          backgroundColor: '#fff', borderWidth: 6, borderColor: colors.blue,
          shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 4,
        }}
      />
    </View>
  );
}

export default function Loan() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [income, setIncome] = useState(120000);
  const [tenure, setTenure] = useState(20);

  const maxEmi = Math.round(income * 0.55);
  const eligible = loanFromEmi(maxEmi, 8.5, tenure);
  const meterPct = Math.max(8, Math.min(100, Math.round((eligible / 15000000) * 100)));
  const meterColor = meterPct > 66 ? colors.emeraldNeon : meterPct > 33 ? '#ffd166' : colors.redSoft;
  const meterLabel = meterPct > 66 ? 'Excellent' : meterPct > 33 ? 'Good' : 'Fair';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}>
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 22, paddingBottom: 14, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
        <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.borderInput, alignItems: 'center', justifyContent: 'center' }}>
          <BackIcon size={19} />
        </Pressable>
        <View>
          <Serif style={{ fontSize: 21 }}>Loan eligibility</Serif>
          <Sans size={11.5} color={colors.muted}>Estimate in seconds · no credit hit</Sans>
        </View>
      </View>

      {/* eligibility meter */}
      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <LinearGradient colors={['#0b0f17', '#16213e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ paddingVertical: 22, paddingHorizontal: 18, borderRadius: 22, alignItems: 'center', overflow: 'hidden' }}>
          <View style={{ position: 'absolute', top: -30, left: -20, width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(10,77,255,.22)' }} />
          <Gauge pct={meterPct} color={meterColor} />
          <Sans size={13} weight={800} color={meterColor} style={{ marginTop: -22 }}>{meterLabel}</Sans>
          <Sans size={11} color="rgba(255,255,255,.6)" style={{ marginTop: 12 }}>You're eligible for up to</Sans>
          <Sans size={32} weight={800} color="#fff" style={{ letterSpacing: -0.5 }}>{fmt(eligible)}</Sans>
          <Sans size={11} color="rgba(255,255,255,.5)" style={{ marginTop: 3 }}>
            at 8.5% over {tenure} years · EMI ₹{fmtC(maxEmi)}/mo
          </Sans>
        </LinearGradient>
      </View>

      {/* income input */}
      <View style={{ paddingHorizontal: 22, paddingTop: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <Sans size={13} weight={800}>Monthly income</Sans>
          <Sans size={16} weight={800} color={colors.blue}>₹{fmtC(income)}</Sans>
        </View>
        <IncomeSlider value={income} onChange={setIncome} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 }}>
          <Sans size={10.5} color={colors.muted}>₹40K</Sans>
          <Sans size={10.5} color={colors.muted}>₹5L</Sans>
        </View>

        <Sans size={13} weight={800} style={{ marginTop: 20, marginBottom: 12 }}>Loan tenure</Sans>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {TENURES.map((t) => {
            const sel = t === tenure;
            return (
              <Pressable
                key={t}
                onPress={() => setTenure(t)}
                style={{
                  flex: 1, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
                  backgroundColor: sel ? colors.blue : '#fff',
                  borderWidth: 1.5, borderColor: sel ? colors.blue : colors.borderInput,
                }}
              >
                <Sans size={12.5} weight={800} color={sel ? '#fff' : colors.slate}>{t}y</Sans>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* bank offers */}
      <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
        <Sans size={13} weight={800} style={{ marginBottom: 12 }}>Pre-approved bank offers</Sans>
        <View style={{ gap: 10 }}>
          {BANKS.map((b) => (
            <View key={b.bank} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border }}>
              <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: b.logo, alignItems: 'center', justifyContent: 'center' }}>
                <BankIcon size={20} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Sans size={13.5} weight={800}>{b.bank}</Sans>
                <Sans size={11} color={colors.muted} style={{ marginTop: 1 }}>EMI ₹{fmtC(emiCalc(eligible, b.rate, tenure))}/mo</Sans>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Sans size={15} weight={800} color={colors.emeraldDark}>{b.rate}%</Sans>
                <Sans size={9.5} color={colors.muted}>interest p.a.</Sans>
              </View>
            </View>
          ))}
        </View>
        <Sans size={10.5} color={colors.faint} style={{ textAlign: 'center', marginTop: 14 }}>
          Indicative only · final approval subject to bank verification
        </Sans>
      </View>
    </ScrollView>
  );
}
