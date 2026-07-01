import React, { useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, font } from '../src/theme';
import { BuildingIcon, ChevronRightIcon, GoogleIcon, LogoIcon, ShieldCheckIcon } from '../src/components/Icons';
import { PrimaryButton, Sans, Serif } from '../src/components/UI';

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('98765 43210');
  const goHome = () => router.replace('/(tabs)/home');

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
      <View style={{ height: 296, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, overflow: 'hidden' }}>
        <LinearGradient colors={['#1a3fd6', '#0a2bb0', '#06165f']} locations={[0, 0.48, 1]} style={{ flex: 1 }}>
          <View style={{ position: 'absolute', top: -50, right: -40, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(0,182,122,.25)' }} />
          <View style={{ position: 'absolute', left: 30, bottom: 38 }}>
            <View
              style={{
                width: 54, height: 54, borderRadius: 16, backgroundColor: '#fff',
                alignItems: 'center', justifyContent: 'center', marginBottom: 16,
                shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 14 }, elevation: 10,
              }}
            >
              <LogoIcon size={30} />
            </View>
            <Serif style={{ fontSize: 30, color: '#fff', lineHeight: 33 }}>Welcome to{'\n'}LaunchNest</Serif>
            <Sans size={13.5} color="rgba(255,255,255,.72)" style={{ marginTop: 8 }}>Verified homes, booked directly.</Sans>
          </View>
        </LinearGradient>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 28, paddingTop: 26, paddingBottom: 36 + insets.bottom }}>
        <Sans size={12} weight={700} color={colors.mutedDark} style={{ letterSpacing: 0.3, marginBottom: 9 }}>MOBILE NUMBER</Sans>
        <View
          style={{
            flexDirection: 'row', alignItems: 'center', gap: 10, height: 58, borderRadius: 16,
            borderWidth: 1.5, borderColor: colors.borderInput, backgroundColor: '#fff', paddingHorizontal: 16, marginBottom: 14,
          }}
        >
          <Sans size={15} weight={700}>🇮🇳 +91</Sans>
          <View style={{ width: 1, height: 24, backgroundColor: colors.borderInput }} />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={{ flex: 1, fontSize: 16, fontFamily: font.sansSemiBold, color: colors.ink, letterSpacing: 1 }}
          />
        </View>
        <PrimaryButton label="Get OTP" onPress={goHome} />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 16 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: '#eceef3' }} />
          <Sans size={11.5} color={colors.muted}>or continue with</Sans>
          <View style={{ flex: 1, height: 1, backgroundColor: '#eceef3' }} />
        </View>

        <Pressable
          onPress={goHome}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 11, height: 54,
            borderRadius: 16, borderWidth: 1.5, borderColor: colors.borderInput, backgroundColor: '#fff', marginBottom: 12,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <GoogleIcon size={20} />
          <Sans size={14.5} weight={700} color={colors.inkSoft}>Continue with Google</Sans>
        </Pressable>

        <Pressable
          onPress={() => router.push('/builder-dashboard')}
          style={({ pressed }) => ({
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 60,
            borderRadius: 16, backgroundColor: colors.ink, paddingHorizontal: 18,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          })}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 38, height: 38, borderRadius: 11, backgroundColor: 'rgba(255,255,255,.1)', alignItems: 'center', justifyContent: 'center' }}>
              <BuildingIcon size={20} color="#fff" />
            </View>
            <View>
              <Sans size={14} weight={800} color="#fff">Builder login</Sans>
              <Sans size={11} color="rgba(255,255,255,.6)">List & manage your projects</Sans>
            </View>
          </View>
          <ChevronRightIcon size={18} color="#fff" />
        </Pressable>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 20 }}>
          <ShieldCheckIcon size={13} color={colors.emerald} />
          <Sans size={11} color={colors.muted}>Bank-grade encryption · KYC secured</Sans>
        </View>
      </View>
    </ScrollView>
  );
}
