import {Tabs} from "expo-router";
import {tabs} from "@/constants/data";
import {View} from "react-native";
import {Image} from "expo-image";
import {useSafeAreaInsets, SafeAreaView} from "react-native-safe-area-context";
import {colors, components} from "@/constants/theme";
// eslint-disable-next-line import/no-named-as-default
import clsx from "clsx";

const tabBar = components.tabBar;

const TabLayout = () => {
    const insets = useSafeAreaInsets();
    const TabIcon = ({focused, icon}: TabIconProps) => {
        return (
            <View className="tabs-icon">
                <View className={clsx('tabs-pill', focused && 'tabs-active')}>
                    <Image source={icon} style={{width: 24, height: 24}}/>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView>
            <Tabs screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: Math.max(insets.bottom, tabBar.horizontalInset),
                    height: tabBar.height,
                    marginHorizontal: tabBar.horizontalInset,
                    borderRadius: tabBar.radius,
                    backgroundColor: colors.primary,
                    borderTopWidth: 0,
                    elevation: 0,
                },
                tabBarItemStyle: {
                    paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
                },
                tabBarIconStyle: {
                    width: tabBar.iconFrame,
                    height: tabBar.iconFrame,
                    alignItems: 'center',
                    justifyContent: 'center',
                }
            }}>
                <Tabs.Screen name="subscriptions/[id]" options={{href: null}}/>
                {
                    tabs.map((tab) => (
                        <Tabs.Screen
                            key={tab.name}
                            name={tab.name}
                            options={{
                                title: tab.title,
                                tabBarIcon: ({focused}) => (
                                    <TabIcon focused={focused} icon={tab.icon}/>
                                )
                            }}/>
                    ))
                }
            </Tabs>
        </SafeAreaView>
    )
}

export default TabLayout
