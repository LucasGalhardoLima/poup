import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollView } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { colors } from '../constants/tokens';
import { motion } from '../constants/motion';

// Prancha 7i: quando o conteúdo rola por baixo do cabeçalho fixo, aparece uma
// linha de 1 px na base dele, em 150 ms. Sem sombra, sem desfoque.
export function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  // A lista que sai (troca de camada, esqueleto, estado vazio) leva a linha
  // junto: a próxima monta no topo e não dispara onScroll.
  const ref = useCallback((node: ScrollView | null) => {
    if (!node) setScrolled(false);
  }, []);
  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrolled(e.nativeEvent.contentOffset.y > 0);
  }, []);
  return { scrolled, scrollProps: { ref, onScroll, scrollEventThrottle: 16 } };
}

export function HeaderHairline({ visible }: { visible: boolean }) {
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(visible ? 1 : 0, { ...motion.saida, reduceMotion: ReduceMotion.Never });
  }, [visible, opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[styles.line, style]} />;
}

const styles = StyleSheet.create({
  line: { height: 1, backgroundColor: colors.border },
});
