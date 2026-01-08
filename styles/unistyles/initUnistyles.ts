/* eslint-disable @typescript-eslint/no-empty-object-type */
import { breakpoints } from "./breakpoints";
import { lightTheme } from "./themes";
import { StyleSheet } from 'react-native-unistyles'

// if you defined breakpoints
type AppBreakpoints = typeof breakpoints

// if you defined themes
type AppThemes = {
  light: typeof lightTheme,
}

// override library types
declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints extends AppBreakpoints {}
  export interface UnistylesThemes extends AppThemes {}
}


StyleSheet.configure({
    themes: {
        light: lightTheme,
        // you can add more themes here
    },
    settings: {
        adaptiveThemes: false, // works exactly the same like in 2.0
        initialTheme: 'light', // works exactly the same like in 2.0
        // plugins are removed, instead transform your styles with static functions
        // experimentalCSSMediaQueries: these options is also removed, and enabled by default with custom parser
        // windowResizeDebounceTimeMs: removed, there is no debouncing anymore. Styles are updated with CSS media queries
        // disableAnimatedInsets: removed, insets won't re-render your views
    }
})