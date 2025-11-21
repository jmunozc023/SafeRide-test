
import React from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Chips from '@/components/Chips';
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

      </ScrollView>
    </SafeAreaView>
  )
}

export default profile

//const styles = StyleSheet.create({})