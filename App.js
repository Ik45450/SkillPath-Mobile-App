import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Switch,
  Alert,
  StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const GREEN = '#009B65';
const BACKGROUND = '#F4F8F5';

// LOGIN SCREEN
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    navigation.navigate('Home', { userName: email.split('@')[0] });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>SkillPath</Text>
      <Text style={styles.subtitle}>Your Skills, Your Future</Text>

      <Text style={styles.heading}>Welcome Back!</Text>
      <Text style={styles.description}>
        Login to continue your learning journey.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={login}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <View style={styles.row}>
        <Text>Don't have an account? </Text>
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Signup')}
        >
          Sign Up
        </Text>
      </View>
    </View>
  );
}

// SIGNUP SCREEN
function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const signup = () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    Alert.alert('Success', 'Registration completed!');
    navigation.navigate('Login');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>SkillPath</Text>
      <Text style={styles.heading}>Create Account</Text>
      <Text style={styles.description}>
        Start your personal development journey.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={signup}>
        <Text style={styles.buttonText}>Create Account</Text>
      </Pressable>

      <View style={styles.row}>
        <Text>Already have an account? </Text>
        <Text
          style={styles.link}
          onPress={() => navigation.navigate('Login')}
        >
          Login
        </Text>
      </View>
    </ScrollView>
  );
}

// HOME SCREEN
function HomeScreen({ route, navigation }) {
  const userName = route.params?.userName || 'Student';
  const [notifications, setNotifications] = useState(true);
  const [search, setSearch] = useState('');

  const skills = [
    'Communication Skills',
    'Programming',
    'Leadership',
    'Problem Solving',
    'Time Management',
  ];

  const filteredSkills = skills.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.homeContainer}>
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.welcome}>Hello, {userName}!</Text>
          <Text style={styles.description}>
            Welcome to your learning journey.
          </Text>
        </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Search skills..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Build Your Future!</Text>
        <Text style={styles.bannerText}>
          Learn new skills and achieve your career goals.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Explore Skills</Text>

      {filteredSkills.map((item, index) => (
        <View style={styles.skillCard} key={index}>
          <Text style={styles.skillText}>{item}</Text>
          <Text style={styles.skillArrow}>Explore {'>'}</Text>
        </View>
      ))}

      {filteredSkills.length === 0 && (
        <Text style={styles.description}>No skills found.</Text>
      )}

      <View style={styles.notificationCard}>
        <Text style={styles.skillText}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ true: GREEN, false: '#999999' }}
        />
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
}

// MAIN APPLICATION
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// STYLES
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: BACKGROUND,
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: GREEN,
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitle: {
    textAlign: 'center',
    color: '#666666',
    marginBottom: 35,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },

  description: {
    color: '#666666',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 15,
  },

  button: {
    backgroundColor: GREEN,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },

  link: {
    color: GREEN,
    fontWeight: 'bold',
  },

  homeContainer: {
    flex: 1,
    backgroundColor: BACKGROUND,
    padding: 20,
    paddingTop: 55,
  },

  homeHeader: {
    marginBottom: 25,
  },

  welcome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: GREEN,
  },

  banner: {
    backgroundColor: GREEN,
    padding: 22,
    borderRadius: 16,
    marginBottom: 25,
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  bannerText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  skillCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  skillText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
  },

  skillArrow: {
    color: GREEN,
    fontWeight: 'bold',
  },

  notificationCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
