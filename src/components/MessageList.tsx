import { View, Text, FlatList } from 'react-native'
import React from 'react'
import messages from '@/data/messages'
import MessageListItem from './MessageListItem'

const MessageList = () => {
    const myId="u-1"
  return (
    <FlatList
    data={messages}
    renderItem={({item})=><MessageListItem message={item} isOwnMessage={item?.user.id==myId}/>}
    contentInsetAdjustmentBehavior='automatic'
    inverted
    showsVerticalScrollIndicator={false}
    />
  )
}

export default MessageList