import { View, ViewStyle, StyleProp } from 'react-native'
import React from 'react'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import { Ionicons } from '@expo/vector-icons';
import ZText from '@/components/ui/text/ZText';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer'; // Import DrawerNavigationProp

const ZDrawerSreenTitle = ({title, others} : {title: string, others?: StyleProp<ViewStyle>}) => {
  const {theme} = useUnistyles();
  const navigation = useNavigation<DrawerNavigationProp<any>>(); // Correctly type the navigation hook
  return (
    <View style={styles.container(others)}>
      <Ionicons
        name="menu"
        size={theme.fontSizes.title}
        color={theme.colors.black.darker}
        onPress={() => navigation.openDrawer()}
        style={styles.icon}
      />
      <ZText
        text={title}
        color={theme.colors.black.darker}
        size={theme.fontSizes.title}
        font={theme.fonts.psemibold}
        fontWeight={800}
      />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  container: (others) => ({
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white.darkTransparent,
    overflow: "visible",
    ...others
  }),
  icon: ({
    marginRight: 15,
    padding: 10,
    paddingLeft: 13,
    paddingBottom: 12,
    backgroundColor: theme.colors.white.main,
    borderColor: theme.colors.white.darker,
    borderLeftWidth: 3,
    borderBottomWidth: 2,
    borderRadius: 10,
    textAlign: "center",
    textAlignVertical: "center",
    zIndex: 2,
  }),
}))


export default ZDrawerSreenTitle