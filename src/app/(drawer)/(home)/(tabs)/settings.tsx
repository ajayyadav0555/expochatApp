import { View, Text, Button } from 'react-native'
import React from 'react'
import { useAuth } from '@clerk/clerk-expo'
import { useSupabase } from '@/providers/SupabaseProvider'



const settings = () => {

  const supabase = useSupabase()
  const { signOut } = useAuth()

  const testInsert = async () => {
    const { data, error } = await supabase.from('Test').insert({ test: "test2" })
    console.log(error)
  }

  const fetchTests = async () => {
    const { data, error } = await supabase.from("Test").select("*")
    console.log(JSON.stringify(data, null, 2))
    console.log(error)
  }
  return (
    <View style={{ flex: 1, "justifyContent": "center", "alignItems": "center" }}>
      <Button title='Sign out' onPress={() => signOut()} />
      <Button title='Test Insert' onPress={() => fetchTests()} />
    </View>
  )
}

export default settings