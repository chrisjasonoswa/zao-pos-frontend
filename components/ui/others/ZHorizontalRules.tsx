import { View, StyleSheet } from 'react-native'
import React from 'react'

const ZHorizontalRule = ({others} : {others?: {}}) => {
  return (
    <View
    style={{
        borderBottomColor: 'black',
        borderBottomWidth: StyleSheet.hairlineWidth,
        ...others
    }}
/>
  )
}

export default ZHorizontalRule