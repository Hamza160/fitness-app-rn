import React from 'react';
import {Stack} from "expo-router";
import {App} from "expo-router/build/rsc/entry";

const Layout = () => {
  return (
    <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default Layout;
