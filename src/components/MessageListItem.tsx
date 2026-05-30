import { View, Text, Image } from 'react-native'
import React from 'react'
import { Message } from '@/types'
type MessageListItemProps = {
    message: Message
    isOwnMessage?: boolean
}
export default function MessageListItem({ message, isOwnMessage }: MessageListItemProps) {
    return (
        <View className={`my-2 px-4 flex-row ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
            <View className='max-w-[75%] gap-1'>
                {
                    message.image && (
                        <Image source={{ uri: message.image }} className='w-48 h-48 rounded-lg' />
                    )
                }
                {
                    message.content && (
                        <View className={`px-4 py-2 rounded-lg ${isOwnMessage ? 'bg-blue-500 self-end' : 'bg-gray-200 self-start'}`} >
                            <Text className={`text-base ${isOwnMessage ? 'text-white' : 'text-neutral-900'}`}>{message.content}</Text>
                        </View>
                    )
                }
            </View>
        </View>
    )
}