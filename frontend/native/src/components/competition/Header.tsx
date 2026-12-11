import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type HeaderProps = {
  title: string;
  onInfoPress?: () => void;
};

export function Header({ title, onInfoPress }: HeaderProps) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { borderBottomColor: theme.backgroundSelected }]}>
      <Text accessibilityRole="header" style={[styles.title, { color: theme.text }]}>
        {title}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`About ${title.toLowerCase()}`}
        onPress={onInfoPress}
        style={({ pressed }) => [styles.infoButton, pressed && styles.pressed]}
      >
        <SymbolView
          name={{ ios: 'info.circle', android: 'info_outline', web: 'info_outline' }}
          size={20}
          tintColor={theme.textSecondary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 85,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    fontStyle: 'italic',
    lineHeight: 24,
    textTransform: 'uppercase',
  },
  infoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
