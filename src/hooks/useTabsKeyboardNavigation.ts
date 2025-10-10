import { KeyboardEvent } from 'react';

type Direction = 'rtl' | 'ltr';

interface useTabsKeyboardNavigationProps {
  direction?: Direction;
  allTabs: string[];
  currentValue: string;
  onUpdate: (newValue: string, event: KeyboardEvent<HTMLElement>) => void;
}

export const useTabsKeyboardNavigation = ({
  allTabs,
  currentValue,
  onUpdate,
}: useTabsKeyboardNavigationProps) => {
  const computedDirection =
    document?.documentElement?.dir === 'rtl' ? 'rtl' : 'ltr';
  const currentIndex = allTabs.indexOf(currentValue);

  const focusTab = (value: string) => {
    const el = document.getElementById(`tab-${value}`);
    if (el) {
      el.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const nextTab = allTabs[(currentIndex + 1) % allTabs.length];
    const previousTab =
      allTabs[(currentIndex - 1 + allTabs.length) % allTabs.length];
    const firstTab = allTabs[0];
    const lastTab = allTabs[allTabs.length - 1];

    let newValue: string | null = null;
    switch (event.key) {
      case 'ArrowLeft':
        newValue = computedDirection === 'ltr' ? previousTab : nextTab;
        break;
      case 'ArrowRight':
        newValue = computedDirection === 'ltr' ? nextTab : previousTab;
        break;
      case 'Home':
        newValue = firstTab;
        break;
      case 'End':
        newValue = lastTab;
        break;
      default:
        break;
    }

    if (newValue) {
      onUpdate(newValue, event);
      focusTab(newValue);
      event.preventDefault();
    }
  };

  return { handleKeyDown };
};
