import { useTabsContext } from '../../contexts/TabsContext';
import { TabProps } from './types';

export const Tab = ({ value, children }: TabProps) => {
  const { selectedValue, setSelectedValue } = useTabsContext();
  const isSelected = selectedValue === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={`panel-${value}`}
      id={`tab-${value}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => setSelectedValue(value)}
    >
      {children}
    </button>
  );
};
