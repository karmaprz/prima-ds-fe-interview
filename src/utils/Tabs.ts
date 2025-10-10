import { TabChildProps } from '../components/Tabs/types';
import React, { ReactNode } from 'react';

export const extractTabValues = (children: ReactNode): string[] => {
  return React.Children.toArray(children)
    .map((child) =>
      React.isValidElement<TabChildProps>(child) ? child.props.value : null,
    )
    .filter(Boolean) as string[];
};
