import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../src/theme';
import { LogoIcon, ShieldCheckIcon } from '../src/components/Icons';
import { Sans, Serif } from '../src/components/UI';

/** Splash: animated logo, pulse ring, auto-advance to onboarding. */
export default function Splash() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const pop = useRef(new Animated.Value(0)).current;
  const ring = useRef(new Animated.Value(0)).current;
  const fade1 = useRef(new Animated.Value(0)).current;
  const fade2 = useRef(new Animated.Value(0)).current;
  const fade3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, tension: 60, friction: 7 }).start();
    Animated.loop(
      Animated.timing(ring, { toValue: 1, duration: 2400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
    ).start();
    const mk = (v: Animated.Value, delay: number) =>
      Animated.timing(v, { toValue: 1, duration: 800, delay, useNativeDriver: true });
    Animated.parallel([mk(fade1, 200), mk(fade2, 400), mk(fade3, 600)]).start();
    const t = setTimeout(() => router.replace('/onboarding'), 2600);
    return () => clearTimeout(t);
  }, [fade1, fade2, fade3, pop, ring, router]);

  const fadeUp = (v: Animated.Value) => ({
    opacity: v,
    transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }],
  });

  return (
    <LinearGradient colors={['#1a3fd6', '#0a2bb0', '#06165f']} locations={[0, 0.4, 1]} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {/* ambient glows */}
      <View style={{ position: 'absolute', top: -60, right: -50, width: 240, height: 240, borderRadius: 120, backgroundColor: 'rgba(0,182,122,.28)' }} />
      <View style={{ position: 'absolute', bottom: 40, left: -60, width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(91,140,255,.25)' }} />

      <View style={{ width: 128, height: 128, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={{
            position: 'absolute', width: 128, height: 128, borderRadius: 36,
            borderWidth: 1.5, borderColor: 'rgba(255,255,255,.5)',
            opacity: ring.interpolate({ inputRange: [0, 0.7, 1], outputRange: [0.55, 0.1, 0] }),
            transform: [{ scale: ring.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.6] }) }],
          }}
        />
        <Animated.View
          style={{
            width: 104, height: 104, borderRadius: 30, backgroundColor: '#fff',
            alignItems: 'center', justifyContent: 'center',
            shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 30, shadowOffset: { width: 0, height: 20 },
            elevation: 12,
            opacity: pop,
            transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.86, 1] }) }],
          }}
        >
          <LogoIcon size={58} />
        </Animated.View>
      </View>

      <Animated.View style={fadeUp(fade1)}>
        <Serif style={{ fontSize: 38, color: '#fff', letterSpacing: 0.5, marginTop: 30 }}>LaunchNest</Serif>
      </Animated.View>
      <Animated.View style={fadeUp(fade2)}>
        <Serif italic style={{ fontSize: 16, color: 'rgba(255,255,255,.78)', marginTop: 6 }}>
          Verified Homes. Direct Booking.
        </Serif>
      </Animated.View>

      <Animated.View
        style={[
          {
            position: 'absolute', bottom: 54 + insets.bottom, flexDirection: 'row', alignItems: 'center', gap: 7,
            backgroundColor: 'rgba(255,255,255,.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,.18)',
            paddingVertical: 8, paddingHorizontal: 15, borderRadius: 30,
          },
          fadeUp(fade3),
        ]}
      >
        <ShieldCheckIcon size={15} color="#fff" />
        <Sans size={12} weight={700} color="#fff" style={{ letterSpacing: 0.4 }}>RERA-VERIFIED MARKETPLACE</Sans>
      </Animated.View>

      <Pressable
        onPress={() => router.replace('/onboarding')}
        hitSlop={12}
        style={{ position: 'absolute', top: insets.top + 18, right: 22 }}
      >
        <Sans size={13} weight={600} color="rgba(255,255,255,.7)">Skip</Sans>
      </Pressable>
    </LinearGradient>
  );
}
