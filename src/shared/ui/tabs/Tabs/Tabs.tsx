import { useState, type FC } from 'react';

import styles from './styles';

type TabItem = {
  content: string;
};

export type TabsProps = {
  index: number;
  tabs: TabItem[];
  onChange: (index: number) => void;
};

export const Tabs: FC<TabsProps> = ({ index, tabs, onChange }) => {
  const [tabIndex, setTabIndex] = useState(index);

  const onClick = (index: number) => {
    setTabIndex(index);
    onChange(index);
  };

  return (
    <div style={styles.tabs}>
      {tabs.map((tab, index) => (
        <button
          key={index}
          style={index === tabIndex ? [styles.btn, styles.active] : styles.btn}
          onClick={() => onClick(index)}
        >
          {tab.content}
        </button>
      ))}
    </div>
  );
};
