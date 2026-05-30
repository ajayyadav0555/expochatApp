import { View, Text, Platform } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
// import Ionicons from "@expo/vector-icons/Ionicons"
import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';
const TabsLayout = () => {
  const isGlass = true;

  if (Platform.OS==="ios") {
    return (
      <NativeTabs>
        <NativeTabs.Trigger name="chat">
          <Label>Chats</Label>
          <Icon sf={'message.fill'} drawable='custom_android_drawable' />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings" >
          <Label>Settings</Label>
          <Icon sf={'gear'} drawable='custom_settings_drawable' />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="search" role='search'>
          <Label>Search</Label>
          <Icon sf={'magnifyingglass'} drawable='custom_search_drawable' />
        </NativeTabs.Trigger>
      </NativeTabs>
    )
  }
  return (
    <Tabs />
  )
}

export default TabsLayout