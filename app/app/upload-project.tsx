import React, { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fmt, font } from '../src/theme';
import { cityOptions } from '../src/data/projects';
import { useApp } from '../src/state/AppState';
import { Sans, Serif } from '../src/components/UI';
import { BackIcon, ArrowRightIcon, CheckIcon, CheckCircleIcon, ShieldCheckIcon, WarnIcon } from '../src/components/Icons';
import { ReraVerdict, detectState, isPlausibleRera, verifyRera } from '../src/services/rera';

const STEP_NAMES = ['Project details', 'RERA verification', 'Inventory & pricing', 'Review & submit'];
const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK'];
const BUILDER = 'Auric Developers';

const glass = { backgroundColor: 'rgba(255,255,255,.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,.09)' } as const;

function Field({
  label, value, onChange, placeholder, keyboardType, autoCapitalize,
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder: string;
  keyboardType?: 'default' | 'number-pad'; autoCapitalize?: 'characters' | 'words' | 'none';
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Sans size={11} weight={800} color="rgba(255,255,255,.55)" style={{ letterSpacing: 0.4, marginBottom: 8 }}>{label}</Sans>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="rgba(255,255,255,.3)"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={{
          height: 52, borderRadius: 14, paddingHorizontal: 15, color: '#fff',
          fontSize: 14.5, fontFamily: font.sansSemiBold, ...glass,
        }}
      />
    </View>
  );
}

function Chip({ label, sel, onPress }: { label: string; sel: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 9, paddingHorizontal: 14, borderRadius: 12,
        backgroundColor: sel ? colors.blue : 'rgba(255,255,255,.06)',
        borderWidth: 1, borderColor: sel ? colors.blue : 'rgba(255,255,255,.1)',
      }}
    >
      <Sans size={12.5} weight={800} color={sel ? '#fff' : 'rgba(255,255,255,.75)'}>{label}</Sans>
    </Pressable>
  );
}

export default function UploadProject() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addUpload } = useApp();

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [bhks, setBhks] = useState<string[]>(['2 BHK', '3 BHK']);
  const [rera, setRera] = useState('');
  const [checking, setChecking] = useState(false);
  const [verdict, setVerdict] = useState<ReraVerdict | null>(null);
  const [price, setPrice] = useState('19000000');
  const [units, setUnits] = useState('120');
  const [submitted, setSubmitted] = useState(false);

  const bhkLabel = bhks
    .map((b) => b.replace(' BHK', '').replace('4+', '4+'))
    .join(',') + ' BHK';
  const priceNum = Number(price) || 0;
  const reraState = detectState(rera);
  const reraPlausible = isPlausibleRera(rera);

  const detailsOk = name.trim().length >= 3 && area.trim().length >= 2 && bhks.length > 0;
  const reraOk = verdict?.status === 'verified' || verdict?.status === 'manual_review';
  const pricingOk = priceNum >= 1000000 && Number(units) > 0;
  const canNext = step === 0 ? detailsOk : step === 1 ? reraOk : step === 2 ? pricingOk : true;

  const runCheck = async () => {
    setChecking(true);
    setVerdict(null);
    const v = await verifyRera(rera, BUILDER);
    setVerdict(v);
    setChecking(false);
  };

  const submit = () => {
    addUpload({
      name: name.trim(), area: area.trim(), city, bhk: bhkLabel, price: priceNum,
      units: Number(units), rera: rera.trim().toUpperCase(),
      reraStatus: verdict?.status === 'verified' ? 'verified' : 'manual_review',
    });
    setSubmitted(true);
  };

  const onCta = () => {
    if (submitted) router.back();
    else if (step < 3) setStep(step + 1);
    else submit();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgDark }}>
      {/* header + stepper */}
      <LinearGradient colors={['#16213e', colors.bgDark]} start={{ x: 0.8, y: 0 }} end={{ x: 0.3, y: 1 }} style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 16 }}>
          <Pressable
            onPress={() => (step > 0 && !submitted ? setStep(step - 1) : router.back())}
            style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,.07)', alignItems: 'center', justifyContent: 'center' }}
          >
            <BackIcon size={19} color="#fff" />
          </Pressable>
          <View>
            <Serif style={{ fontSize: 20, color: '#fff' }}>Upload project</Serif>
            <Sans size={11.5} color="rgba(255,255,255,.5)">{submitted ? 'Submitted' : STEP_NAMES[step]} · {BUILDER}</Sans>
          </View>
        </View>
        {!submitted && (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {STEP_NAMES.map((_, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', flex: i < STEP_NAMES.length - 1 ? 1 : 0 }}>
                  <View
                    style={{
                      width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
                      backgroundColor: done ? colors.emerald : active ? colors.blue : 'rgba(255,255,255,.08)',
                    }}
                  >
                    {done ? <CheckIcon size={13} color="#fff" strokeWidth={2.6} /> : (
                      <Sans size={12} weight={800} color={active ? '#fff' : 'rgba(255,255,255,.45)'}>{i + 1}</Sans>
                    )}
                  </View>
                  {i < STEP_NAMES.length - 1 && (
                    <View style={{ flex: 1, height: 2.5, borderRadius: 2, backgroundColor: done ? colors.emerald : 'rgba(255,255,255,.1)', marginHorizontal: 4 }} />
                  )}
                </View>
              );
            })}
          </View>
        )}
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 + insets.bottom }} keyboardShouldPersistTaps="handled">
        {submitted ? (
          <View style={{ alignItems: 'center', paddingVertical: 26 }}>
            <LinearGradient colors={['#00d68a', '#00a86b']} start={{ x: 0.2, y: 0 }} end={{ x: 0.9, y: 1 }} style={{ width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
              <CheckIcon size={44} color="#fff" strokeWidth={2.6} />
            </LinearGradient>
            <Serif style={{ fontSize: 24, color: '#fff' }}>Project submitted</Serif>
            <Sans size={13.5} color="rgba(255,255,255,.6)" style={{ marginTop: 8, textAlign: 'center', lineHeight: 20 }}>
              {name} is {verdict?.status === 'verified'
                ? 'RERA-verified and queued for listing review. It typically goes live within 24 hours.'
                : 'queued for manual RERA verification by the LaunchNest admin team.'}
            </Sans>
            <View style={{ alignSelf: 'stretch', marginTop: 22, padding: 16, borderRadius: 16, ...glass }}>
              {[
                { k: 'RERA status', v: verdict?.status === 'verified' ? 'Verified ✓' : 'Manual review', c: verdict?.status === 'verified' ? '#00d492' : '#ffb86b' },
                { k: 'Inventory', v: `${units} units · ${bhkLabel}` },
                { k: 'Starting price', v: fmt(priceNum) },
              ].map((r, i) => (
                <View key={r.k} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: i < 2 ? 10 : 0 }}>
                  <Sans size={12} color="rgba(255,255,255,.55)">{r.k}</Sans>
                  <Sans size={13} weight={800} color={r.c ?? '#fff'}>{r.v}</Sans>
                </View>
              ))}
            </View>
          </View>
        ) : step === 0 ? (
          <View>
            <Field label="PROJECT NAME" value={name} onChange={setName} placeholder="e.g. Auric Bayside" autoCapitalize="words" />
            <Field label="AREA / LOCALITY" value={area} onChange={setArea} placeholder="e.g. Versova" autoCapitalize="words" />
            <Sans size={11} weight={800} color="rgba(255,255,255,.55)" style={{ letterSpacing: 0.4, marginBottom: 8 }}>CITY</Sans>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {cityOptions.map((c) => <Chip key={c} label={c} sel={c === city} onPress={() => setCity(c)} />)}
            </View>
            <Sans size={11} weight={800} color="rgba(255,255,255,.55)" style={{ letterSpacing: 0.4, marginBottom: 8 }}>CONFIGURATIONS</Sans>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {BHK_OPTIONS.map((b) => (
                <Chip
                  key={b}
                  label={b}
                  sel={bhks.includes(b)}
                  onPress={() => setBhks((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]))}
                />
              ))}
            </View>
          </View>
        ) : step === 1 ? (
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 16, backgroundColor: 'rgba(0,182,122,.08)', borderWidth: 1, borderColor: 'rgba(0,182,122,.2)', marginBottom: 18 }}>
              <ShieldCheckIcon size={20} color="#00d492" strokeWidth={1.8} />
              <Sans size={12} weight={600} color="rgba(255,255,255,.8)" style={{ flex: 1, lineHeight: 17 }}>
                Every listing is checked against the official state RERA registry before it can go live.
              </Sans>
            </View>
            <Field label="RERA REGISTRATION NUMBER" value={rera} onChange={(v) => { setRera(v); setVerdict(null); }} placeholder="e.g. P51800012345" autoCapitalize="characters" />
            {rera.trim().length > 3 && (
              <Sans size={11.5} weight={700} color={reraState ? '#5b8cff' : '#ffb86b'} style={{ marginTop: -6, marginBottom: 12 }}>
                {reraState
                  ? `Format recognised · ${reraState} RERA`
                  : reraPlausible
                    ? 'State not auto-detected — you can still verify; unmatched numbers go to manual review'
                    : 'Keep typing — RERA numbers are at least 8 characters'}
              </Sans>
            )}
            <Pressable
              disabled={!reraPlausible || checking}
              onPress={runCheck}
              style={{
                height: 50, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
                backgroundColor: reraPlausible && !checking ? colors.blue : 'rgba(255,255,255,.08)',
              }}
            >
              {checking ? <ActivityIndicator color="#fff" /> : null}
              <Sans size={14} weight={800} color={reraPlausible && !checking ? '#fff' : 'rgba(255,255,255,.4)'}>
                {checking ? 'Checking registry…' : 'Verify against RERA registry'}
              </Sans>
            </Pressable>

            {verdict && (
              <View
                style={{
                  marginTop: 16, padding: 16, borderRadius: 16, borderWidth: 1,
                  backgroundColor: verdict.status === 'verified' ? 'rgba(0,182,122,.1)' : verdict.status === 'manual_review' ? 'rgba(255,176,32,.09)' : 'rgba(255,77,109,.1)',
                  borderColor: verdict.status === 'verified' ? 'rgba(0,182,122,.3)' : verdict.status === 'manual_review' ? 'rgba(255,176,32,.25)' : 'rgba(255,77,109,.25)',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: verdict.status === 'invalid_format' ? 0 : 10 }}>
                  {verdict.status === 'verified' ? <CheckCircleIcon size={20} /> : <WarnIcon size={20} color={verdict.status === 'manual_review' ? '#ffb86b' : colors.redSoft} />}
                  <Sans size={14} weight={800} color="#fff">
                    {verdict.status === 'verified' ? 'Registration verified' : verdict.status === 'manual_review' ? 'Needs manual verification' : verdict.status === 'mismatch' ? 'Verification failed' : 'Invalid number'}
                  </Sans>
                </View>
                {'record' in verdict && verdict.record ? (
                  <View style={{ gap: 6 }}>
                    {[
                      { k: 'Registered project', v: verdict.record.projectName },
                      { k: 'Promoter', v: verdict.record.promoter },
                      { k: 'District', v: verdict.record.district },
                      { k: 'Valid till', v: verdict.record.validTill },
                    ].map((r) => (
                      <View key={r.k} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Sans size={11.5} color="rgba(255,255,255,.55)">{r.k}</Sans>
                        <Sans size={12} weight={700} color="#fff">{r.v}</Sans>
                      </View>
                    ))}
                  </View>
                ) : null}
                {'reason' in verdict ? (
                  <Sans size={11.5} color="rgba(255,255,255,.65)" style={{ marginTop: 8, lineHeight: 16 }}>{verdict.reason}</Sans>
                ) : null}
                {verdict.status === 'manual_review' && (
                  <Sans size={11.5} weight={700} color="#ffb86b" style={{ marginTop: 8 }}>
                    You can still submit — the listing stays hidden until an admin verifies it.
                  </Sans>
                )}
              </View>
            )}
          </View>
        ) : step === 2 ? (
          <View>
            <Field label="STARTING PRICE (₹)" value={price} onChange={(v) => setPrice(v.replace(/[^0-9]/g, ''))} placeholder="e.g. 19000000" keyboardType="number-pad" />
            {priceNum > 0 && (
              <Sans size={11.5} weight={700} color="#5b8cff" style={{ marginTop: -6, marginBottom: 12 }}>Will display as {fmt(priceNum)} onward</Sans>
            )}
            <Field label="TOTAL UNITS" value={units} onChange={(v) => setUnits(v.replace(/[^0-9]/g, ''))} placeholder="e.g. 120" keyboardType="number-pad" />
            <Sans size={11} weight={800} color="rgba(255,255,255,.55)" style={{ letterSpacing: 0.4, marginBottom: 8 }}>MEDIA</Sans>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {['Cover photo', 'Floor plans', 'Brochure PDF'].map((m) => (
                <View key={m} style={{ flex: 1, height: 82, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,.22)', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                  <Sans size={20} weight={800} color="rgba(255,255,255,.4)">+</Sans>
                  <Sans size={10} weight={700} color="rgba(255,255,255,.5)">{m}</Sans>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <View>
            <View style={{ padding: 16, borderRadius: 18, ...glass }}>
              <Sans size={17} weight={800} color="#fff">{name}</Sans>
              <Sans size={12} color="rgba(255,255,255,.55)" style={{ marginTop: 3 }}>{area}, {city}</Sans>
              <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,.1)', marginVertical: 13 }} />
              {[
                { k: 'RERA', v: `${rera.toUpperCase()} · ${verdict?.status === 'verified' ? 'Verified ✓' : 'Manual review'}`, c: verdict?.status === 'verified' ? '#00d492' : '#ffb86b' },
                { k: 'Configurations', v: bhkLabel },
                { k: 'Starting price', v: `${fmt(priceNum)} onward` },
                { k: 'Inventory', v: `${units} units` },
              ].map((r, i) => (
                <View key={r.k} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: i < 3 ? 9 : 0 }}>
                  <Sans size={12} color="rgba(255,255,255,.55)">{r.k}</Sans>
                  <Sans size={12.5} weight={800} color={r.c ?? '#fff'}>{r.v}</Sans>
                </View>
              ))}
            </View>
            <Sans size={11.5} color="rgba(255,255,255,.45)" style={{ marginTop: 14, lineHeight: 17 }}>
              By submitting you confirm the details match the RERA registration and authorise LaunchNest to display registry data alongside your listing.
            </Sans>
          </View>
        )}
      </ScrollView>

      {/* CTA */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 18, paddingTop: 12, paddingBottom: insets.bottom + 14, backgroundColor: 'rgba(10,13,22,.96)' }}>
        <Pressable
          disabled={!canNext}
          onPress={onCta}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 56,
            borderRadius: 16,
            backgroundColor: !canNext ? 'rgba(255,255,255,.08)' : submitted || step === 3 ? colors.emerald : colors.blue,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <Sans size={15} weight={800} color={canNext ? '#fff' : 'rgba(255,255,255,.35)'}>
            {submitted ? 'Back to dashboard' : step === 3 ? 'Submit for listing' : 'Continue'}
          </Sans>
          {!submitted && canNext && <ArrowRightIcon size={18} color="#fff" />}
        </Pressable>
      </View>
    </View>
  );
}
