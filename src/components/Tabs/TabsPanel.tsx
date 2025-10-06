import { TabsPanelProps } from './types';
import { useTabsContext } from '../../contexts/TabsContext';

export const TabsPanel = ({ children, value }: TabsPanelProps) => {
  const { selectedValue } = useTabsContext();
  if (selectedValue !== value) return null;

  return (
    <div
      data-state="active"
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
    >
      {children}
    </div>
  );
};
