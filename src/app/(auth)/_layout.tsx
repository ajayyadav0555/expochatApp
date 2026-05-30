import { Stack } from 'expo-router'

const AuthLayout = () => {
  return (
    <Stack>
       <Stack.Screen name='sign-in' options={{title:"Sign In",headerLargeTitle:true}} />
      <Stack.Screen name='sign-up' options={{title:"Sign Up",headerLargeTitle:true}} />
     
    </Stack>
  )
}

export default AuthLayout