import { Tabs } from 'expo-router';
import BottomNavigationBar from '../../components/BottomNavigationBar';
import { memberActiveTab, memberTabs } from '../../navigation/memberTabs';

export default function MemberLayout() {
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const currentScreen = state.routes[state.index].name;
        // Screens behind a tab keep their parent tab lit
        const activeRoute = memberActiveTab[currentScreen] ?? currentScreen;

        return (
          <BottomNavigationBar
            tabs={memberTabs}
            activeRoute={activeRoute}
            onTabPress={(route) => navigation.navigate(route)}
          />
        );
      }}
    />
  );
}