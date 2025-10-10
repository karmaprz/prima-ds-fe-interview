import { ReactNode } from 'react';

export type TabsProps = {
  children: ReactNode;
  defaultValue?: string;
  labelId: string;
};

export type TabsListProps = {
  children: ReactNode;
};

export type TabProps = {
  value: string;
  children: ReactNode;
};

export type TabsPanelProps = {
  value: string;
  children: ReactNode;
};

export type TabsContextType = {
  selectedValue: string;
  setSelectedValue: (value: string) => void;
  labelId: string;
};

export type TabChildProps = {
  value: string;
};
