import { TabsPanel } from './components/Tabs/TabsPanel';
import { TabsList } from './components/Tabs/TabsList';
import { Tab } from './components/Tabs/Tab';
import { Tabs } from './components/Tabs/Tabs';

export const App = () => {
  return (
    <main>
      <h1 id="tabs-label">Design System Tabs</h1>

      <Tabs defaultValue="tab1" labelId="tabs-label" variant="pill">
        <TabsList>
          <Tab value="tab1">Tab 1</Tab>
          <Tab value="tab2">Tab 2</Tab>
          <Tab value="tab3">Tab 3</Tab>
        </TabsList>

        <TabsPanel value="tab1">Content for Tab 1</TabsPanel>
        <TabsPanel value="tab2">Content for Tab 2</TabsPanel>
        <TabsPanel value="tab3">Content for Tab 3</TabsPanel>
      </Tabs>
    </main>
  );
};

export default App;
