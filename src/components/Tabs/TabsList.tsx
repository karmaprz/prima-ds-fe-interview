import { useTabsKeyboardNavigation } from '../../hooks/useTabsKeyboardNavigation';
import { TabsListProps } from './types';
import { useTabsContext } from '../../contexts/TabsContext';
import { extractTabValues } from '../../utils/Tabs';

export const TabsList = ({ children }: TabsListProps) => {
  const { selectedValue, setSelectedValue, labelId } = useTabsContext();
  const tabValues = extractTabValues(children);

  const { handleKeyDown } = useTabsKeyboardNavigation({
    allTabs: tabValues,
    currentValue: selectedValue,
    onUpdate: (newValue) => {
      setSelectedValue(newValue);
    },
  });

  return (
    <div
      role="tablist"
      aria-orientation="horizontal"
      aria-labelledby={labelId}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {children}
    </div>
  );
};
