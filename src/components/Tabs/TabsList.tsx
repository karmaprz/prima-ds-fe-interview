import { useTabsKeyboardNavigation } from '../../hooks/useTabsKeyboardNavigation';
import { TabsListProps } from './types';
import { useTabsContext } from '../../contexts/TabsContext';
import { extractTabValues } from '../../utils/Tabs';
import './Tabs.css';

export const TabsList = ({ children }: TabsListProps) => {
  const { selectedValue, setSelectedValue, labelId, variant } =
    useTabsContext();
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
      className={`tabs__list tabs__list--${variant}`}
      aria-labelledby={labelId}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {children}
    </div>
  );
};
