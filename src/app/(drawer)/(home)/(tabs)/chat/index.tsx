import { View, Text, FlatList } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import ChannelListItem from '@/components/ChannelListItem'
import channels from '@/data/channels'

const ChannelListScreen = () => {
  return (
    <View className='flex-1  justify-center'>
      <FlatList data={channels}
      className='bg-white'
        renderItem={({ item }) => {
          return (
            <ChannelListItem channel={item} />

          )
        }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior='automatic'
        />
    </View>
  )
}

export default ChannelListScreen;