import { useState } from 'react';
import { TabsProps } from './types';
import { TabsContext } from '../../contexts/TabsContext';

export const Tabs = ({ defaultValue, children, labelId }: TabsProps) => {
  const [selectedValue, setSelectedValue] = useState(defaultValue || '');

  return (
    <TabsContext.Provider value={{ selectedValue, setSelectedValue, labelId }}>
      <>{children}</>
    </TabsContext.Provider>
  );
};
