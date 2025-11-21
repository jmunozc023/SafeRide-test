
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Chips from '@/components/chips';
import Rating from '@/components/Rating';
import SettingsItem from '@/components/SettingsItem';
import images from '../../../constants/images';

const profile = () => {
  const handleLogout = () => {
  };
  return (
    <SafeAreaView className='h-full bg-accent-100'>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName='pb-32 px-7'
      >
        <View className='flex flex-row items-center justify-between mt-5'>
          <Text className='text-xl font-roboto-bold'>Perfil</Text>
        </View>
        <View className='flex-row justify-center mt-5'>
          <View className='flex flex-col items-center relative mt-5'>
            <Image source={images.profile} className='size-40 relative rounded-full' />
          </View>
        </View>
        <View className='flex flex-col items-center relative w-full'>
          <Chips label="Usuario Verificado" onPress={() => { }} />
        </View>
        <View className='items-center flex flex-row justify-center'>
          <Rating icon={images.star} title="4.5" />
          <Text className='pl-5'>(206) Viajes</Text>
        </View>
        <View className='flex flex-col mt-10'>
          <SettingsItem icon={images.settings} title="Informacion Personal" onPress={() => {}} />
          <SettingsItem icon={images.history} title="Historial de viajes" onPress={() => {}} />
          <SettingsItem icon={images.job} title="Informacion laboral" onPress={() => {}} />
          <SettingsItem icon={images.reviews} title="Reseñas" onPress={() => {}} />
          <SettingsItem icon={images.logout} title="Cerrar sesión" onPress={handleLogout} textStyle=" border-accent-300 mt-10 pt-4" showArrow={false} />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default profile

//const styles = StyleSheet.create({})