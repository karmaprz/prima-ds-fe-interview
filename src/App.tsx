import { TabsPanel } from './components/Tabs/TabsPanel';
import { TabsList } from './components/Tabs/TabsList';
import { Tab } from './components/Tabs/Tab';
import { Tabs } from './components/Tabs/Tabs';
import { Badge } from './components/Badge/Badge';

export const App = () => {
  return (
    <main>
      <h1 id="tabs-label">Design System Tabs and Badge</h1>

      <Tabs defaultValue="link" labelId="tabs-label" variant="pill">
        <TabsList>
          <Tab value="link">Link</Tab>
          <Tab value="slider">
            Slider <Badge label="deprecated" />
          </Tab>
          <Tab value="breadcrumb">
            Breadcrumb <Badge variant="positive" label="New!" />
          </Tab>
        </TabsList>

        <TabsPanel value="link">
          Links are used as navigational elements. They navigate users to
          another location, such as a different site, resource, or section
          within the same page.
        </TabsPanel>
        <TabsPanel value="slider">
          Sliders provide a visual indication of adjustable content, where the
          user can increase or decrease the value by moving the handle along a
          horizontal track
        </TabsPanel>
        <TabsPanel value="breadcrumb">
          The breadcrumb is a secondary navigation pattern that helps a user
          understand the hierarchy among levels and navigate back through them.
        </TabsPanel>
      </Tabs>
    </main>
  );
};

export default App;
