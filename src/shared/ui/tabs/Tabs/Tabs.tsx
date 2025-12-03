import { type FC } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useTheme } from '~/shared/lib/ThemeContext/useTheme';
import { getStyles } from './styles';

type TabItem = {
  content: string;
};

export type TabsProps = {
  index: number;
  tabs: TabItem[];
  onChange: (index: number) => void;
};

export const Tabs: FC<TabsProps> = ({ index, tabs, onChange }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const onClick = (newIndex: number) => {
    onChange(newIndex);
  };

  return (
    <View style={styles.tabs}>
      {tabs.map((tab, i) => (
        <Pressable
          key={i}
          style={i === index ? { ...styles.btn, ...styles.active } : styles.btn}
          onPress={() => onClick(i)}
        >
          <Text
            style={
              i === index
                ? { ...styles.btnText, ...styles.activeBtnText }
                : styles.btnText
            }
          >
            {tab.content}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};
