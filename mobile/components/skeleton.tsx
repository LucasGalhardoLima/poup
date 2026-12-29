import { useEffect } from 'react';
import { View, Text, StyleSheet, type DimensionValue } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { motion, skeletonPulseTo } from '../constants/motion';
import { useReduceMotion } from '../hooks/use-reduce-motion';
import { colors, fontFamily, radii, borderWidth, spacing } from '../constants/tokens';

// Skeleton of pranchas 4d/3e/5a/5c. All bars pulse together (they mount in the
// same frame); static under "Reduzir movimento".
export function SkeletonBar({ width, height, radius = height / 2 }: { width: DimensionValue; height: number; radius?: number }) {
  const reduce = useReduceMotion();
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.value = reduce ? 1 : withRepeat(withTiming(skeletonPulseTo, motion.pulso), -1, true);
    return () => cancelAnimation(opacity);
  }, [reduce, opacity]);
  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[styles.bar, { width, height, borderRadius: radius }, pulse]} />;
}

interface SkeletonRowProps {
  // Raiz (5a): the item's name is local and shows for real; only the
  // "menor no X" line and the price turn into bars.
  title?: string;
}

export function SkeletonRow({ title }: SkeletonRowProps) {
  if (title != null) {
    return (
      <View style={[styles.row, styles.rowCentered]}>
        <View style={styles.textColumn}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <SkeletonBar width="45%" height={10} />
        </View>
        <SkeletonBar width={44} height={16} />
      </View>
    );
  }
  return (
    <View style={styles.row}>
      <View style={[styles.textColumn, styles.barsColumn]}>
        <SkeletonBar width="75%" height={14} />
        <SkeletonBar width="45%" height={10} />
      </View>
      <View style={styles.valueOffset}>
        <SkeletonBar width={44} height={16} />
      </View>
    </View>
  );
}

// The three rows every list loading state shows (4d, 3e, 5c).
export function SkeletonRows() {
  return (
    <View style={styles.rows} accessible accessibilityLabel="Carregando">
      <SkeletonRow />
      <SkeletonRow />
      <SkeletonRow />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.skeleton,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    minHeight: 64,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: '#fff',
    borderWidth,
    borderColor: colors.border,
    borderRadius: radii.md, borderCurve: 'continuous',
  },
  rowCentered: {
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
    minWidth: 0,
    gap: spacing.sm,
  },
  barsColumn: {
    paddingTop: 3,
  },
  valueOffset: {
    marginTop: 3,
  },
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: 16,
    color: colors.ink,
  },
  rows: {
    gap: spacing.sm,
  },
});
