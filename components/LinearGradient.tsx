import React from 'react';
import { View, ViewStyle, Platform } from 'react-native';

interface LinearGradientProps {
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  style?: ViewStyle;
  children?: React.ReactNode;
}

export default function LinearGradient({ 
  colors, 
  start = { x: 0, y: 0 }, 
  end = { x: 1, y: 0 }, 
  style, 
  children 
}: LinearGradientProps) {
  if (Platform.OS === 'web') {
    // Calculate angle from start/end points
    const angle = Math.atan2(end.y - start.y, end.x - start.x) * (180 / Math.PI) + 90;
    const gradientStyle = {
      background: `linear-gradient(${angle}deg, ${colors.join(', ')})`,
    };
    
    return (
      <View style={[style, gradientStyle as any]}>
        {children}
      </View>
    );
  }

  // For native platforms, create a simple fallback with the first color
  return (
    <View style={[style, { backgroundColor: colors[0] }]}>
      {children}
    </View>
  );
}