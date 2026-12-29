import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { colors, fontFamily, radii, targets, borderWidth, spacing } from '../constants/tokens';

interface SearchFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  // Resultado's cap depends on keyboard visibility (5 with keyboard / 8
  // without, mobile/CLAUDE.md "Tetos"), which the parent can't observe from
  // internal focus state alone — forwarded in addition to it, not instead.
  onFocus?: () => void;
  onBlur?: () => void;
}

// States: vazio (empty, gray icon/text) and em foco (green border + ✕ to
// clear). Verified empty state on the artifact; focused state composes the
// same tokens per the explicit spec ("borda verde e ✕") since the artifact's
// static mockup only renders the empty state.
//
// forwardRef: app/scan.tsx's "Digitar o nome em vez disso" needs to focus
// this field on the still-mounted root screen after going back — see
// lib/search-focus.ts.
export const SearchField = forwardRef<TextInput, SearchFieldProps>(function SearchField(
  { value, onChangeText, placeholder = 'buscar produto', onFocus, onBlur },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  useImperativeHandle(ref, () => inputRef.current as TextInput, []);

  return (
    // 2c: tocar em qualquer ponto (lupa, margem, texto) foca. accessible={false}
    // para o leitor de tela ver um só elemento, o TextInput.
    <Pressable accessible={false} onPress={() => inputRef.current?.focus()} style={[styles.field, focused && styles.focused]}>
      <Search size={20} color={focused ? colors.secondary : colors.absence} strokeWidth={2.2} />
      <TextInput
        ref={inputRef}
        accessibilityLabel={`${placeholder}, campo de busca`}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.secondary}
        selectionColor={colors.brand}
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        style={[styles.input, { color: focused ? colors.ink : colors.secondary }]}
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChangeText('')} accessibilityRole="button" accessibilityLabel="Limpar busca" style={styles.clearTarget}>
          <View style={styles.clearDot}>
            <X size={12} color="#fff" strokeWidth={3} />
          </View>
        </Pressable>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  field: {
    height: targets.button,
    backgroundColor: '#fff',
    borderWidth,
    borderColor: colors.border,
    borderRadius: radii.md, borderCurve: 'continuous',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    paddingHorizontal: spacing.lg,
  },
  focused: {
    borderColor: colors.brand,
  },
  clearTarget: {
    width: targets.touch,
    height: targets.touch,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing.md, // touch target stays 44, icon stays 14 from the field's edge (mirrors the search icon)
  },
  clearDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.absence,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    height: '100%',
    fontFamily: fontFamily.medium,
    fontSize: 16,
  },
});
