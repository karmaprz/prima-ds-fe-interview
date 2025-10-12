import { useState } from 'react';
import { TabsProps } from './types';
import { TabsContext } from '../../contexts/TabsContext';
import './Tabs.css';

export const Tabs = ({
  defaultValue = '',
  children,
  labelId,
  variant = 'pill',
}: TabsProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue || '');

  return (
    <TabsContext.Provider
      value={{ selectedValue, setSelectedValue, labelId, variant }}
    >
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
};
