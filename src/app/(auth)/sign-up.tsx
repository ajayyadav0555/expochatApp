import * as React from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSignUp } from '@clerk/clerk-expo';
import { Link, useRouter } from 'expo-router';

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState('');

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;

    try {
      await signUp.create({ emailAddress, password });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      // Show verification form
      setPendingVerification(true);
    } catch (err) {
      Alert.alert("Error", (err as Error).message);
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return;

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({ code });

      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace('/');
      } else {
        Alert.alert("Code is not correct");
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      Alert.alert("Error", (err as Error).message);
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // Verification form
  if (pendingVerification) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text style={{ marginBottom: 10 }}>Verify your email</Text>
        <TextInput
          value={code}
          placeholder="Enter your verification code"
          onChangeText={setCode}
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            padding: 10,
            width: '80%',
            marginBottom: 10,
            borderRadius: 5,
          }}
        />
        <TouchableOpacity
          onPress={onVerifyPress}
          style={{
            backgroundColor: '#537a54',
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 5,
          }}
        >
          <Text style={{ color: '#fff' }}>Verify</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Sign-up form
  return (
    <View className="flex-1 items-center justify-center">
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Sign up</Text>
      <TextInput
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        onChangeText={setEmailAddress}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          width: '80%',
          marginBottom: 10,
          borderRadius: 5,
        }}
      />
      <TextInput
        value={password}
        placeholder="Enter password"
        secureTextEntry
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          width: '80%',
          marginBottom: 10,
          borderRadius: 5,
        }}
      />
      <TouchableOpacity
        onPress={onSignUpPress}
        style={{
          backgroundColor: '#537a54',
          paddingVertical: 10,
          paddingHorizontal: 20,
          borderRadius: 5,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: '#fff' }}>Continue</Text>
      </TouchableOpacity>
      <View style={{ flexDirection: 'row', gap: 5 }}>
        <Text>Already have an account?</Text>
        <Link href="/sign-in">
          <Text style={{ color: '#537a54' }}>Sign in</Text>
        </Link>
      </View>
    </View>
  );
}
