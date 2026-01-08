import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import ZDrawerContent from '@/components/ui/drawer/ZDrawerContent';
import { navs } from '@/constants/navigationItems';
import { RouteNav } from '@/types/components/nav';
import { useUnistyles } from 'react-native-unistyles';

export default function Layout() {
  const drawerScreens = navs.flatMap(navGroup => navGroup.routes);
  const {theme} = useUnistyles();

  return (
    <>
      <GestureHandlerRootView style={{ flex: 1}}>
          <Drawer
            drawerContent={ZDrawerContent}
            initialRouteName={drawerScreens[0].name}
            screenOptions={{
              drawerStyle: {
                width: 320,
                backgroundColor: theme.colors.white.main,
              },
              headerShown:false,
              drawerType: "front"
            }}
          >
              {drawerScreens.map((drawerScreen : RouteNav) =>{
                return (
                  <Drawer.Screen
                    name={drawerScreen.name}
                    key={drawerScreen.key}
                    options={{
                      drawerLabel: drawerScreen.label,
                      headerTitle: drawerScreen.label,
                      drawerIcon: ({ size, color}) => (
                        <Ionicons name={drawerScreen.iconName} size={size} color={color} iconStyle="solid"/>
                      ),
                    }}
                  />
                )
              })}
          </Drawer>
      </GestureHandlerRootView>
    </>
  );
}
