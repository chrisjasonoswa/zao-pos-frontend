import { StyleSheet } from 'react-native-unistyles'
import React from 'react'
import { TouchableOpacity, StyleProp, ViewStyle } from 'react-native'
import { Ionicons } from '@expo/vector-icons';
import ZText from "../text/ZText";
import { IoniconName } from "@/types/components/icon";

const ZButton = ({
  title,
  titleSize,
  titleFont,
  icon,
  iconSize,
  labelColor,
  buttonColor,
  borderColor,
  borderWidth,
  onPress,
  containerStyle
} : {
  title: string,
  titleSize: number,
  titleFont: string,
  icon?: IoniconName,
  iconSize?: number,
  labelColor: string,
  buttonColor: string,
  borderColor?: string,
  borderWidth?: string,
  onPress : () => void
  containerStyle?: StyleProp<ViewStyle>
}) =>{
  //Styling

  return (
    <TouchableOpacity
      style={styles.mainContainer(buttonColor, borderColor, borderWidth, containerStyle)}
      onPress={onPress}
    >
      {icon &&(
        <Ionicons
          name={icon}
          size={iconSize ?? titleSize * 1.5}
          color={labelColor}
          style={{ marginRight: 32 }}
        />
      )}
      <ZText
        text={title}
        color={labelColor}
        size={titleSize}
        font={titleFont}
      />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create(() => ({
  mainContainer: (buttonColor, borderColor, borderWidth, containerStyle) => ({
    borderRadius: 4,
    backgroundColor: buttonColor,
    borderColor: borderColor,
    borderWidth: borderWidth,
    flexDirection: "row",
    alignItems: "center",
    ...containerStyle
  }),
}))

export default ZButton