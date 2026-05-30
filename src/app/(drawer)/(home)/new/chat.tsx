import UserList from "@/components/UserList";
import { User } from "@/types";
import { Text, View } from "react-native";

export default function NewChat(){

    const handleUserPress=(user:User)=>{
        console.log("User pressed:",user.full_name);
    }
    return (
        <View className="bg-white">
            <UserList onPress={handleUserPress} />
        </View>
    )
}