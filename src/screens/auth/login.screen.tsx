import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import styles from './auth.styles';

// Placeholder icons for social buttons
const fbIcon =
  'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg';
const googleIcon =
  'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg';
const appleIcon =
  'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg';

const LoginScreen = () => {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        {/* Placeholder for checkmark logo */}
        <View style={styles.logoBox}>
          <Text style={styles.logoCheck}>✓</Text>
        </View>
      </View>
      {/* Heading */}
      <Text style={styles.heading}>Let's got started!</Text>
      {/* Inputs */}
      <TextInput
        style={styles.input}
        placeholder="EMAIL ADDRESS"
        placeholderTextColor="#bdbdbd"
      />
      <TextInput
        style={styles.input}
        placeholder="PASSWORD"
        placeholderTextColor="#bdbdbd"
        secureTextEntry
      />
      {/* Sign up button */}
      <TouchableOpacity style={styles.signupBtn}>
        <Text style={styles.signupBtnText}>Sign up</Text>
      </TouchableOpacity>
      {/* Or sign up with */}
      <Text style={styles.orText}>or sign up with</Text>
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialBtn}>
          <Image source={{ uri: fbIcon }} style={styles.socialIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Image source={{ uri: googleIcon }} style={styles.socialIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Image source={{ uri: appleIcon }} style={styles.socialIcon} />
        </TouchableOpacity>
      </View>
      {/* Already have account */}
      <View style={styles.bottomTextContainer}>
        <Text style={styles.bottomText}>
          Already an account? <Text style={styles.loginText}>Log in</Text>
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;
