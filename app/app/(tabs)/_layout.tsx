import React from 'react';
import { Pressable, View } from 'react-native';
import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { colors } from '../../src/theme';
import { CalendarIcon, CompareIcon, HomeIcon, ProfileIcon, SearchIcon } from '../../src/components/Icons';
import { Sans } from '../../src/components/UI';
import { ScreenLauncher } from '../../src/components/ScreenLauncher';

const TABS = [
  { name: 'home', label: 'Home', Icon: HomeIcon },
  { name: 'explore', label: 'Explore', Icon: SearchIcon },
  { name: 'compare', label: 'Compare', Icon: CompareIcon },
  { name: 'visits', label: 'Visits', Icon: CalendarIcon },
  { name: 'profile', label: 'Profile', Icon: ProfileIcon },
] as const;

function GlassTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 14, paddingBottom: insets.bottom + 10 }} pointerEvents="box-none">
      <BlurView
        intensity={45}
        tint="light"
        style={{
          flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,.72)',
          borderWidth: 1, borderColor: 'rgba(11,30,80,.07)',
          borderRadius: 24, paddingVertical: 9, paddingHorizontal: 8, overflow: 'hidden',
          shadowColor: 'rgba(10,30,80,1)', shadowOpacity: 0.22, shadowRadius: 15, shadowOffset: { width: 0, height: 12 },
          elevation: 10,
        }}
      >
        {TABS.map((t, i) => {
          const active = state.index === i;
          const c = active ? colors.blue : colors.muted;
          return (
            <Pressable
              key={t.name}
              onPress={() => navigation.navigate(t.name)}
              style={{ flex: 1, alignItems: 'center', gap: 4 }}
            >
              <t.Icon size={23} color={c} fill={active && t.name === 'home' ? 'rgba(10,77,255,.12)' : 'none'} />
              <Sans size={10.5} weight={700} color={c}>{t.label}</Sans>
            </Pressable>
          );
        })}
      </BlurView>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.bg } }} tabBar={(props) => <GlassTabBar {...props} />}>
        {TABS.map((t) => (
          <Tabs.Screen key={t.name} name={t.name} />
        ))}
      </Tabs>
      <ScreenLauncher />
    </View>
  );
}
