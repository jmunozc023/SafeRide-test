import CustomButton from '@/components/CustomButton';
import Textbox from '@/components/Textbox';
import React, { useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '../constants/images';

const Signin = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const handleLogin = () => {
    if (!email.includes('@')) {
      setEmailError('Correo inválido');
      return;
    }
    setEmailError('');
    // Lógica de inicio de sesión aquí
  };
  return (
    <SafeAreaView className='bg-primary-300 h-full'>
      <ScrollView contentContainerClassName='pb-6 items-center'>
        <Image source={images.logo} className='w-full h-3/6 justify-center' resizeMode='contain' />
        <View className='px-2 w-full'>
          <Text className='text-accent-100 font-roboto-bold text-xl text-center mb-3'>Ingresa tu correo corporativo para empezar</Text>
          <Textbox
            label='Correo corporativo'
            placeholder='usuario@empresa.com'
            keyboardType='email-address'
            autoCapitalize='none'
            value={email}
            onChangeText={(text: string) => {
              setEmail(text);
              setEmailError('');
            }}
            labelStyle='text-accent-100'
            containerStyle='bg-accent-100'
            inputStyle='text-black-300'
            error={emailError}
          />
          <Textbox
            label='Contraseña'
            placeholder='contraseña'
            secureTextEntry={true}
            labelStyle='text-accent-100'
            containerStyle='bg-accent-100'
            inputStyle='text-black-300'
          />
          <CustomButton
            title='Continuar'
            onPress={handleLogin}
            variant='primary'
          />
          <CustomButton
            title='Continuar con Google'
            onPress={handleLogin}
            icon={images.google}
            variant='secondary'
          />
          <CustomButton
            title='Continuar con Microsoft'
            onPress={handleLogin}
            icon={images.microsoft}
            variant='secondary'
          />
          <Text
            className='text-accent-100 font-roboto text-base text-left mb-4'>No estas registrado? Crea tu cuenta aqui
          </Text>
          <Text
            className='text-accent-100 font-roboto text-base text-left mb-4'>Olvidaste tu contraseña? Recuperar
          </Text>
          <Text
            className='text-accent-100 font-roboto-italic mt-3 text-base text-center'>Al continuar, aceptas nuestros términos de servicio
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Signin
