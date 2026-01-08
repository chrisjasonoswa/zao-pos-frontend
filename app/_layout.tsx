import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout(){
  return (
    <>
      <StatusBar backgroundColor="white" style="dark"/>
      <Stack>
        <Stack.Screen name="(nav)" options={{ headerShown: false }}/>
      </Stack>
    </>
  );
};

