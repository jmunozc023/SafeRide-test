import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '../constants/images';



const signin = () => {
  const handleLogin = () => {
    // Lógica de inicio de sesión aquí
  };
  return (
    <SafeAreaView className='bg-primary-300 h-full'>
      <ScrollView contentContainerClassName='pb-8 items-center'>
        <Image source={images.logo} className='w-4/5 h-3/5 justify-center' resizeMode='contain' />
        <View className='px-8 w-full'>
          <Text className='text-accent-100 font-roboto-bold text-xl text-center mb-4'>Ingresa tu correo corporativo para empezar</Text>
          <Text className='text-accent-100 font-roboto-regular text-base text-left'>Correo corporativo:</Text>
          <TouchableOpacity onPress={handleLogin} className='bg-secondary-300 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5 mb-5 flex-row items-center justify-center relative'>
            <Text className='text-center w-full font-roboto-medium text-accent-100'>Continuar</Text>
          </TouchableOpacity>
          <Text className='text-accent-100 font-roboto-regular text-base text-left'>Inicia Sesión con Google:</Text>
          <TouchableOpacity onPress={handleLogin} className='bg-accent-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5 mb-5 flex-row items-center justify-center relative'>
            <Image source={images.google} className='w-6 h-6 absolute left-6' resizeMode='contain' />
            <Text className='text-center w-full font-roboto-medium text-black-300'>Continuar con Google</Text>
          </TouchableOpacity>
          <Text className='text-accent-100 font-roboto-regular text-base text-left'>Inicia Sesión con Microsoft:</Text>
          <TouchableOpacity onPress={handleLogin} className='bg-accent-100 shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5 mb-5 flex-row items-center justify-center relative'>
            <Image source={images.microsoft} className='w-6 h-6 absolute left-6' resizeMode='contain' />
            <Text className='text-center w-full font-roboto-medium text-black-300'>Continuar con Microsoft</Text>
          </TouchableOpacity>
          <Text className='text-accent-100 font-roboto-regular text-base text-left mb-4'>No estas registrado? Crea tu cuenta aqui</Text>
          <Text className='text-accent-100 font-roboto-regular text-base text-center'>Al continuar, aceptas nuestros términos de servicio</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default signin

//const styles = StyleSheet.create({})