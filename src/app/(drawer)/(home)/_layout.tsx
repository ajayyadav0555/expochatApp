import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const HomeLayout = () => {
  return (
    <Stack>
      <Stack.Screen name='(tabs)' options={{ headerShown: false, title: "Home" }} />
      <Stack.Screen name='channel/[id]' options={{
        title: "Channel",
        headerBackButtonDisplayMode: 'minimal',
        // headerLargeTitle: true,
        // headerTransparent: true,
      }} />
      <Stack.Screen name='new/chat' options={{
        title: "New Chat",
        // headerBackButtonDisplayMode: 'minimal',
        presentation: 'modal',
      }} />
    </Stack>
  )
}

export default HomeLayout