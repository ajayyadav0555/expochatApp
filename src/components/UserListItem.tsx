import { View, Text, Image, Pressable } from 'react-native'
import React from 'react'
import { User } from '@/types'




type UserListItemProps = {
  user: User
  onPress?: (user: User) => void
}
const UserListItem = ({ user, onPress }: UserListItemProps) => {
  return (
    <Pressable onPress={()=>onPress?.(user)} className='flex-row items-center p-4 gap-4 border-b border-gray-100'>
      {
        user.avatar_url ? (
          <Image source={{ uri: user.avatar_url }} className='w-12 h-12 rounded-full' />

        ) : (
          <View className='w-12 h-12 rounded-full bg-gray-300 items-center justify-center'>
            <Text className='text-white text-lg font-bold'>
              {user.first_name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )
      }
      <Text className='text-gray-900'>{user.first_name} {user.last_name}</Text>
    </Pressable>
  )
}

export default UserListItem