import { render, screen, fireEvent } from '@testing-library/react';
import { Tabs } from './Tabs';
import { TabsList } from './TabsList';
import { Tab } from './Tab';
import { TabsPanel } from './TabsPanel';

describe('Tabs component', () => {
  it('renders all tabs and panels', () => {
    render(
      <Tabs defaultValue="tab1" labelId="tabs-label">
        <TabsList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
        </TabsList>

        <TabsPanel value="tab1">Content 1</TabsPanel>
        <TabsPanel value="tab2">Content 2</TabsPanel>
      </Tabs>,
    );

    expect(screen.getByText('Tab 1')).toBeInTheDocument();
    expect(screen.getByText('Tab 2')).toBeInTheDocument();

    expect(screen.getByText('Content 1')).toBeVisible();
    expect(screen.queryByText('Content 2')).not.toBeVisible();
  });

  it('switches panels on tab click', () => {
    render(
      <Tabs defaultValue="tab1" labelId="tabs-label">
        <TabsList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
        </TabsList>

        <TabsPanel value="tab1">Content 1</TabsPanel>
        <TabsPanel value="tab2">Content 2</TabsPanel>
      </Tabs>,
    );

    fireEvent.click(screen.getByText('Tab 2'));

    expect(screen.getByText('Content 2')).toBeVisible();
    expect(screen.queryByText('Content 1')).not.toBeVisible();
  });

  it('applies aria-selected correctly', () => {
    render(
      <Tabs defaultValue="tab1" labelId="tabs-label">
        <TabsList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
        </TabsList>
        <TabsPanel value="tab1">Content 1</TabsPanel>
        <TabsPanel value="tab2">Content 2</TabsPanel>
      </Tabs>,
    );

    const tab1 = screen.getByText('Tab 1');
    const tab2 = screen.getByText('Tab 2');

    expect(tab1).toHaveAttribute('aria-selected', 'true');
    expect(tab2).toHaveAttribute('aria-selected', 'false');

    fireEvent.click(tab2);

    expect(tab1).toHaveAttribute('aria-selected', 'false');
    expect(tab2).toHaveAttribute('aria-selected', 'true');
  });

  it('renders all panels with the correct tabIndex', () => {
    render(
      <Tabs defaultValue="tab1" labelId="tabs-label">
        <TabsList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
        </TabsList>

        <TabsPanel value="tab1">Content 1</TabsPanel>
        <TabsPanel value="tab2">Content 2</TabsPanel>
      </Tabs>,
    );

    const panels = screen.getAllByRole('tabpanel');
    panels.forEach((panel) => {
      expect(panel).toHaveAttribute('tabIndex', '0');
    });
  });
});
