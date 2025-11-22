import React from 'react';
import { Image, ImageSourcePropType, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface CustomButtonProps extends TouchableOpacityProps{
    title: string;
    onPress: () => void;
    icon?: ImageSourcePropType;
    containerStyle?: string;
    textStyle?: string;
    iconStyle?: string;
    variant?: 'primary' | 'secondary' | 'outline';
}

const CustomButton = ({
    title,
    onPress,
    icon,
    containerStyle,
    textStyle,
    iconStyle,
    variant = 'primary',
    ...props
}: CustomButtonProps) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return 'bg-secondary-300';
            case 'secondary':
                return 'bg-accent-100';
            case 'outline':
                return 'bg-transparent border-2 border-secondary-300';
            default:
                return 'bg-secondary-300';
        }
    };
    const getTextVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return 'text-accent-100';
            case 'secondary':
                return 'text-black-300';
            case 'outline':
                return 'text-secondary-300';        
            default:
                return 'text-accent-100';
        }
    };

  return (
    <TouchableOpacity
        onPress={onPress}
        className={`shadow-md shadow-zinc-600 rounded-full w-full py-3 mt-2 mb-2 flex-row items-center justify-center relative ${getVariantStyles()} ${containerStyle}`}
        {...props}>
        {icon && (
            <Image 
                source={icon}
                className={`w-6 h-6 absolute left-6 ${iconStyle}`}
                resizeMode='contain'/>
        )}
        <Text 
            className={`text-center w-full font-roboto-medium ${getTextVariantStyles()} ${textStyle}`}>
            {title}
        </Text>

    </TouchableOpacity>
  )
}

export default CustomButton
