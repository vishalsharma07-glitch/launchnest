import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../src/theme';
import { Sans, Serif } from '../src/components/UI';
import { BackIcon } from '../src/components/Icons';

interface Notif {
  type: string;
  title: string;
  sub: string;
  color: string;
  iconBg: string;
  unread?: boolean;
}

const GROUPS: { day: string; items: Notif[] }[] = [
  {
    day: 'Today',
    items: [
      { type: 'Price drop', title: 'Vantage One 2 BHK now ₹82L — down ₹3L', sub: 'Kharadi, Pune · 2h ago', color: colors.emerald, iconBg: 'rgba(0,182,122,.1)', unread: true },
      { type: 'Construction', title: 'Meridian Skyline hit 62% — slab 14 poured', sub: 'Your booked project · 5h ago', color: colors.blue, iconBg: 'rgba(10,77,255,.08)', unread: true },
      { type: 'Visit reminder', title: 'Site visit Sat 11:30 AM with Priya', sub: 'Cab pickup confirmed · 6h ago', color: colors.amber, iconBg: 'rgba(224,138,43,.12)', unread: true },
    ],
  },
  {
    day: 'Earlier',
    items: [
      { type: 'New launch', title: 'Aurelia Heights opens for booking in Gurugram', sub: '3,4 BHK from ₹3.1 Cr · Tue', color: colors.purple, iconBg: 'rgba(108,71,182,.1)' },
      { type: 'Booking', title: 'Token receipt for Unit 1203 is ready', sub: 'Download from documents · Mon', color: colors.blue, iconBg: 'rgba(10,77,255,.08)' },
      { type: 'Offer', title: 'Launch week: save up to ₹4L on tokens', sub: 'Select new launches · Sun', color: colors.emerald, iconBg: 'rgba(0,182,122,.1)' },
    ],
  },
];

export default function Notifications() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View
        style={{
          paddingTop: insets.top + 8, paddingHorizontal: 22, paddingBottom: 14,
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          backgroundColor: 'rgba(251,251,253,.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(11,30,80,.05)',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.borderInput, alignItems: 'center', justifyContent: 'center' }}>
            <BackIcon size={19} />
          </Pressable>
          <Serif style={{ fontSize: 21 }}>Notifications</Serif>
        </View>
        <Sans size={12} weight={700} color={colors.blue}>Mark all read</Sans>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 + insets.bottom }}>
        {GROUPS.map((g) => (
          <View key={g.day} style={{ marginBottom: 6 }}>
            <Sans size={11} weight={800} color={colors.muted} style={{ letterSpacing: 0.4, textTransform: 'uppercase', marginTop: 8, marginBottom: 11, marginLeft: 2 }}>
              {g.day}
            </Sans>
            <View style={{ gap: 10 }}>
              {g.items.map((n) => (
                <View
                  key={n.title}
                  style={{
                    flexDirection: 'row', gap: 12, padding: 14, borderRadius: 16,
                    backgroundColor: n.unread ? '#fff' : 'rgba(255,255,255,.6)',
                    borderWidth: 1, borderColor: n.unread ? 'rgba(10,77,255,.14)' : colors.border,
                  }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: n.iconBg, alignItems: 'center', justifyContent: 'center' }}>
                    <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: n.color }} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Sans size={10} weight={800} color={n.color} style={{ letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 3 }}>{n.type}</Sans>
                    <Sans size={13.5} weight={800} style={{ lineHeight: 17 }}>{n.title}</Sans>
                    <Sans size={11.5} color={colors.muted} style={{ marginTop: 3 }}>{n.sub}</Sans>
                  </View>
                  {n.unread ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.blue, marginTop: 4 }} /> : null}
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
