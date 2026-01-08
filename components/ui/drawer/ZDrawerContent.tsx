import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Text, View } from "react-native";
import { navs } from "@/constants/navigationItems";
import { GeneralNavConfig, RouteNav, StateRoute } from "@/types/components/nav";
import { Ionicons } from "@expo/vector-icons";
import ZButton from '@/components/ui/button/ZButton';
import { useUnistyles } from "react-native-unistyles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ZHorizontalRule from "../others/ZHorizontalRules";

export default function CustomDrawerContent(props: any){
    const {theme} = useUnistyles();
    const insets = useSafeAreaInsets();
    const { state, navigation, descriptors } = props;

    //Update the key of our custom navs object to the key set to the drawer screens/items
    for(let navGroup of navs){
        for(let route of navGroup.routes){
            const stateRouteObject = state.routes.find((sr : StateRoute) => sr.name === route.name);
            route.key = stateRouteObject.key;
            route.params = stateRouteObject.params;
        }
    }

    return (
    <DrawerContentScrollView {...props}
        style={{paddingHorizontal: 15, marginBottom: insets.bottom, paddingTop: 10, backgroundColor: theme.colors.white.main}}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
    >
        <View>
            {/* Company Logo + Nav Items excluding logout*/}
            <View style={{marginBottom: 20}}>
                <Ionicons name="logo-angular" size={40} color={theme.colors.primary.main}/>
            </View>

            {/* Display the all navigation items with their group*/}
            {navs.map((navGroup: GeneralNavConfig) => {
              return (
                  <View 
                      key={navGroup.group}
                      style={{marginBottom: 15}}
                  >
                      {/* Display the label for each navigation group */}
                      <Text style={{color: theme.colors.black.main, fontFamily: theme.fonts.pbold}}>{navGroup.group}</Text>
                      
                      {/* Display the group navigation items for each navigation group */}
                      {navGroup.routes.map((route: RouteNav) => {
                          const isFocused = state.index === state.routes.findIndex((r: { name: any, key: any}) => r.name === route.name);
                          return (
                              <DrawerItem
                                  key={route.key}
                                  label={descriptors[route.key].options.drawerLabel as string}
                                  icon={({ color, size }) =>
                                      descriptors[route.key].options.drawerIcon &&
                                      descriptors[route.key].options.drawerIcon({ color, size: theme.fontSizes.normal * 1.3})
                                  }
                                  focused={isFocused}
                                  activeTintColor={theme.colors.primary.main} // Custom active text color
                                  activeBackgroundColor={theme.colors.primary.light} // Custom active background color
                                  inactiveTintColor={theme.colors.black.dark} // Custom inactive text color
                                  pressColor={theme.colors.primary.light}
                                  onPress={() => navigation.navigate(route.name)}
                                  labelStyle={{fontFamily: theme.fonts.psemibold, fontSize: theme.fontSizes.normal}}
                                  style={{margin: 0, borderRadius: 10}}
                              />
                          );
                      })}
                  </View>
              );
            })}
        </View>
        
        {/* Logout*/}
        <View style={{marginBottom: 20}}>
            <ZHorizontalRule others={{paddingHorizontal: 20}}/>
            <ZButton
                title="Log Out"
                titleSize={17}
                titleFont={theme.fonts.psemibold}
                icon="log-out"
                labelColor={theme.colors.black.main}
                buttonColor="transparent"
                containerStyle={{
                    paddingVertical: 25,
                    paddingHorizontal: 20,
                }}
                onPress={() => {}}
            />
        </View>
    </DrawerContentScrollView>
    )
}