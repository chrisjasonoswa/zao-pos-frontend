import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native-unistyles';
import { ScrollView } from 'react-native-gesture-handler';
import { View } from 'react-native';


// Specify the type of navigation for the drawer
const ZSafeAreaView = ({
  children
} : {
  children : React.ReactNode,
}) => {
  return (
    <SafeAreaView style={styles.safeAreaView()}>
      <ScrollView
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}
      >
        {children}
        <View style={{height: 20}}></View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create((theme) => ({
  safeAreaView: () => ({
    flex: 1 ,
    // borderColor: "green",
    // borderWidth: 3,
    backgroundColor: theme.colors.white.dark,
    paddingTop: 10,
    paddingHorizontal: 15,
    zIndex: 0,
  })
}))

export default ZSafeAreaView;
