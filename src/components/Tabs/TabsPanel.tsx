import { TabsPanelProps } from './types';
import { useTabsContext } from '../../contexts/TabsContext';

export const TabsPanel = ({ children, value }: TabsPanelProps) => {
  const { selectedValue } = useTabsContext();
  const isActive = selectedValue === value;

  return (
    <div
      role="tabpanel"
      id={`panel-${value}`}
      data-state={isActive ? 'active' : 'none'}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      aria-hidden={!isActive}
      style={{ display: isActive ? 'block' : 'none' }}
    >
      {children}
    </div>
  );
};
