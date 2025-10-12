import { useTabsContext } from '../../contexts/TabsContext';
import { TabProps } from './types';
import './Tabs.css';

export const Tab = ({ value, children }: TabProps) => {
  const { selectedValue, setSelectedValue, variant } = useTabsContext();
  const isSelected = selectedValue === value;
  if (!value) {
    throw new Error('Tab is missig `value` prop');
  }

  return (
    <button
      className={
        isSelected
          ? `tabs__tab tabs__tab--${variant} tabs__tab--${variant}-selected`
          : `tabs__tab tabs__tab--${variant} tabs__tab--${variant}-default`
      }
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
