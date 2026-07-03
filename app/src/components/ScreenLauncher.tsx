import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { GridIcon } from './Icons';
import { Sans, Serif } from './UI';

const ITEMS: { label: string; n: string; bg: string; href: string }[] = [
  { label: 'Splash', n: 'S', bg: colors.blue, href: '/' },
  { label: 'Onboarding', n: 'O', bg: colors.blue, href: '/onboarding' },
  { label: 'Login / Signup', n: 'L', bg: colors.blue, href: '/login' },
  { label: 'Home', n: 'H', bg: colors.emerald, href: '/(tabs)/home' },
  { label: 'Explore', n: 'E', bg: colors.emerald, href: '/(tabs)/explore' },
  { label: 'Property Detail', n: 'P', bg: colors.emerald, href: '/property' },
  { label: 'Unit Selection', n: 'U', bg: colors.emerald, href: '/unit-selection' },
  { label: 'Booking Flow', n: 'B', bg: colors.emerald, href: '/booking' },
  { label: 'Site Visit Scheduler', n: 'V', bg: colors.emerald, href: '/(tabs)/visits' },
  { label: 'Compare Projects', n: 'C', bg: colors.emerald, href: '/(tabs)/compare' },
  { label: 'Construction Updates', n: 'T', bg: colors.amber, href: '/construction' },
  { label: 'Profile', n: 'M', bg: colors.emerald, href: '/(tabs)/profile' },
  { label: 'Loan Eligibility', n: '₹', bg: colors.blue, href: '/loan' },
  { label: 'Notifications', n: 'N', bg: colors.blue, href: '/notifications' },
  { label: 'Builder Dashboard', n: 'D', bg: '#111726', href: '/builder-dashboard' },
  { label: 'Upload Project (RERA check)', n: 'R', bg: '#111726', href: '/upload-project' },
  { label: 'Admin Dashboard', n: 'A', bg: '#111726', href: '/admin-dashboard' },
];

/** Floating grid button that jumps to any of the 16 prototype screens. */
export function ScreenLauncher() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={{
          position: 'absolute', right: 14, bottom: insets.bottom + 108, width: 42, height: 42,
          borderRadius: 14, backgroundColor: 'rgba(11,16,32,.82)',
          alignItems: 'center', justifyContent: 'center',
          shadowColor: 'rgba(10,30,80,1)', shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 10 },
          elevation: 10,
        }}
      >
        <GridIcon size={20} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(7,10,22,.5)' }} onPress={() => setOpen(false)}>
          <Pressable
            onPress={() => {}}
            style={{
              position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '84%',
              backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30,
              paddingTop: 20, paddingHorizontal: 18,
            }}
          >
            <View style={{ width: 42, height: 5, borderRadius: 3, backgroundColor: '#e3e6ee', alignSelf: 'center', marginBottom: 16 }} />
            <Serif style={{ fontSize: 21, marginBottom: 3 }}>All screens</Serif>
            <Sans size={12.5} color="#8a90a2" style={{ marginBottom: 16 }}>Jump anywhere in the LaunchNest prototype</Sans>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 + insets.bottom }}>
              {ITEMS.map((m) => (
                <Pressable
                  key={m.label}
                  onPress={() => {
                    setOpen(false);
                    router.push(m.href as never);
                  }}
                  style={{
                    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12,
                    borderRadius: 15, marginBottom: 6, backgroundColor: '#f6f7fb',
                  }}
                >
                  <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: m.bg, alignItems: 'center', justifyContent: 'center' }}>
                    <Sans size={13} weight={800} color="#fff">{m.n}</Sans>
                  </View>
                  <Sans size={14} weight={600} color={colors.inkSoft}>{m.label}</Sans>
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
