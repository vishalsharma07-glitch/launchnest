import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from 'react-native-svg';

let uid = 0;

interface Props {
  /** Three stops of the 160° gradient, top-left → bottom-right */
  colors: readonly [string, string, string];
  style?: StyleProp<ViewStyle>;
  /** Opacity of the radial white sheen at the top-right (prototype default .30) */
  highlight?: number;
  children?: React.ReactNode;
}

/**
 * Placeholder "property photo": the prototype's layered
 * radial-white-sheen + 160° three-stop linear gradient fill.
 */
export function GradBox({ colors, style, highlight = 0.3, children }: Props) {
  const id = React.useRef(`g${++uid}`).current;
  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <Svg width="100%" height="100%" style={{ position: 'absolute' }} preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={`${id}l`} x1="0" y1="0" x2="0.64" y2="1">
            <Stop offset="0" stopColor={colors[0]} />
            <Stop offset="0.5" stopColor={colors[1]} />
            <Stop offset="1" stopColor={colors[2]} />
          </LinearGradient>
          <RadialGradient id={`${id}r`} cx="75%" cy="12%" r="75%">
            <Stop offset="0" stopColor="#ffffff" stopOpacity={highlight} />
            <Stop offset="0.48" stopColor="#ffffff" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id}l)`} />
        <Rect width="100%" height="100%" fill={`url(#${id}r)`} />
      </Svg>
      {children}
    </View>
  );
}
