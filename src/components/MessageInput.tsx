import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { set } from 'date-fns';
const MessageInput = () => {
    const [message, setMessage] = React.useState('');
    const [image, setImage] = React.useState<string | null>(null);
    const handleSent = () => {
        console.log("first")
        setMessage('');
        setImage(null);
    }
const isMessageEmpty=!message.trim().length && !image;
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={80}
        >

            <SafeAreaView edges={["bottom"]} className='bg-white p-2  gap-4  border-t border-gray-200'>
                {image && (
                    <View className='w-32 h-32'>
                        <Image source={{ uri: image }} className='w-full h-full' />
                        <Pressable className='absolute -top-2 -right-2 bg-gray-200 rounded-full w-6 h-6 items-center justify-center'
                            onPress={() => setImage(null)}>
                            <Ionicons name="close" size={14} color="gray"
                            />
                        </Pressable>
                    </View>
                )}
                <View className='flex-row items-center'>

                    <Pressable onPress={pickImage} className='bg-gray-200 rounded-full p-2 w-10 h-10'>
                        <Ionicons name="image" size={20} color="#6B7280" />
                    </Pressable>
                    <TextInput placeholder='Type something...' className='bg-gray-100 flex-1 rounded-3xl px-4 py-3 text-gray-900 text-base max-h-[120px]'
                        value={message}
                        onChangeText={setMessage}
                        multiline
                    />
                    <Pressable onPress={handleSent} className={`${!isMessageEmpty ? "bg-blue-500" : "bg-gray-200"} 
            rounded-full p-2 w-10 h-10`} disabled={isMessageEmpty}
                    >
                        <Ionicons name="send" size={20} color={!isMessageEmpty ? "white" : "#6B7280"}
                        />
                    </Pressable>
                </View>

            </SafeAreaView>
        </KeyboardAvoidingView>
    )
}

export default MessageInput
