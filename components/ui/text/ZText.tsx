import {Text, TextStyle, View, } from 'react-native'
import React from 'react'
import { StyleSheet } from 'react-native-unistyles';

const ZText = ({
  text,
  color,
  size,
  font,
  fontWeight,
  textAlign,
  onPress,
  containerStyle,
} : {
  text: string,
  fontWeight?: number,
  color?: string,
  size?: number,
  font?: string,
  textAlign?: 'left' | 'right' | 'auto' | 'center' | 'justify',
  onPress?: () => void,
  containerStyle?: object
}) => {
  const defaultSize = 18;

  return (
    <View style={styles.container(containerStyle)}
    >
      <Text
        onPress={onPress}
        style={{
          fontFamily: font ?? "Poppins-Regular",
          fontWeight: (fontWeight ?? "500") as TextStyle["fontWeight"],
          fontSize: size ?? defaultSize,
          color: color ?? "black",
          textAlign: textAlign
        }}
      >
        {String(text)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(()=> ({
  container: (containerStyle) => ({
    ...containerStyle,
  }),
}))
export default ZText