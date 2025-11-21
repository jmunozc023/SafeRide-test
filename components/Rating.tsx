import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

interface RatingProps {
    icon: ImageSourcePropType;
    title: string;
}

const Rating = ({ icon, title }: RatingProps) => {
  return (
    <View className='flex flex-row items-center'>
        <Image source={icon} style={styles.iconStyle} />
        <Text className='pl-3'>{title}</Text>
    </View>
  )
}

export default Rating

const styles = StyleSheet.create({
    iconStyle: {
        tintColor: '#1D9DD9',
        width: 16,
        height: 16,
        resizeMode: 'contain',
    }
})