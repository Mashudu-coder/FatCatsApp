import { Tabs } from 'expo-router';
import BottomNavigationBar from '../../components/BottomNavigationBar';
import { useAuth } from '../../context/AuthContext';
import { adminActiveTab, adminBaseTabs, superAdminTab } from '../../navigation/adminTabs';

export default function AdminLayout() {
  const { role } = useAuth();
  const tabs = role === 'super-admin' ? [...adminBaseTabs, superAdminTab] : adminBaseTabs;

  return (
    <Tabs
      backBehavior="history"
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const currentScreen = state.routes[state.index].name;
        const activeRoute = adminActiveTab[currentScreen] ?? currentScreen;

        return (
          <BottomNavigationBar
            tabs={tabs}
            activeRoute={activeRoute}
            onTabPress={(route) => navigation.navigate(route)}
          />
        );
      }}
    />
  );
}