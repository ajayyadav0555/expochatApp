import users from "@/data/users";
import { FlatList } from "react-native";
import UserListItem from "./UserListItem";
import { User } from "@/types";



type UserListProps={
    onPress?:(userId:User)=>void
}
export default function UserList({onPress}:UserListProps){
    return (
        <FlatList 
        data={users}
        renderItem={({item})=><UserListItem user={item} onPress={onPress} />}
        />
    )
}