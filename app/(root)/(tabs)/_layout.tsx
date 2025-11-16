import { Tabs } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';

import images from '../../../constants/images';

const TabIcon = ({focused, title, icon}: {focused: boolean, title: string, icon: any}) => (
    <View className='mt-1 flex flex-col items-center'>
        <Image source={icon} tintColor={focused ? '#0A477E' : '#1D9DD9'} resizeMode='contain' className='size-6'/>
        <Text className={focused ? 'text-primary-300 font-roboto-medium size-1/2' : 'text-secondary-300 font-roboto size-1/2'} >{title}</Text>
    </View>
)

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: {
            backgroundColor: 'white',
            position: 'absolute',
            borderTopColor: 'colors.primary-300',
            borderTopWidth: 1,
            minHeight: 70,
            paddingBottom: 10,
            paddingTop: 5,
        }
    }}>
        <Tabs.Screen name="index" options={{
            title: 'Home',
            headerShown: false,
            tabBarIcon: ({focused}) =>(
                <TabIcon focused={focused} icon={images.home} title='Inicio'/>
            )
        }}/>
        <Tabs.Screen name="history" options={{
            title: 'History',
            headerShown: false,
            tabBarIcon: ({focused}) =>(
                <TabIcon focused={focused} icon={images.history} title='Historial'/>
            )
        }}/>
        <Tabs.Screen name="metrics" options={{
            title: 'Metrics',
            headerShown: false,
            tabBarIcon: ({focused}) =>(
                <TabIcon focused={focused} icon={images.metrics} title='Métricas'/>
            )
        }}/>
        <Tabs.Screen name="profile" options={{
            title: 'Profile',
            headerShown: false,
            tabBarIcon: ({focused}) =>(
                <TabIcon focused={focused} icon={images.profile} title='Perfil'/>
            )
        }}/>
    </Tabs>
  )
}

export default TabsLayout