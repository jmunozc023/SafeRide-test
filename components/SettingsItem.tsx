import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SettingsItemProps {
    icon: ImageSourcePropType;
    title: string;
    onPress?: () => void;
    textStyle?: string;
    showArrow?: boolean;
};

const SettingsItem = ({icon, title, onPress, textStyle, showArrow = true }: SettingsItemProps) => {
    return (
        <TouchableOpacity>
            <View className={`flex flex-row items-start justify-items-start py-4 border-accent-300 ${textStyle}`}>
                <Image source={icon} style={styles.iconStyle} className='pl-20' />
                <Text className='text-base font-roboto-regular pl-16'>{title}</Text>
            </View>
        </TouchableOpacity>

    )
}

export default SettingsItem
const styles = StyleSheet.create({
    iconStyle: {
        tintColor: '#1D9DD9',
        width: 24,
        height: 24,
        resizeMode: 'contain',
    }
});