import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Text, TextInput, TextInputProps, TouchableWithoutFeedback, View } from 'react-native';

interface TextboxProps extends TextInputProps {
    label?: string;
    labelStyle?: string;
    containerStyle?: string;
    inputStyle?: string;
    error?: string;
    placeholderTextColor?: string;
}

const Textbox = ({
    label, 
    secureTextEntry = false, 
    labelStyle = '', 
    containerStyle = '', 
    inputStyle = '', 
    error,
    placeholderTextColor = '#8C8E98',
    ...props}: TextboxProps) => {
    const [isFocused, setIsFocused] = useState(false);
  return (
    <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className='my-2 w-full'>
                {label && (
                    <Text className={`text-base font-roboto-medium mb-1 ${labelStyle}`}>
                        {label}
                    </Text>
                )}
                <View
                    className={
                        `flex 
                        flex-row 
                        justify-start 
                        items-center 
                        relative 
                        bg-accent-100 
                        rounded-full 
                        border ${
                            isFocused 
                            ? 'border-primary-300'
                            : error 
                            ? 'border-danger' 
                            : 'border-black-200'} 
                            ${containerStyle}`}>
                    <TextInput 
                        className={`rounded-full
                         p-2
                         font-roboto
                         text-base
                         flex-1
                         ml-2
                         text-left
                         ${inputStyle}`}
                         placeholderTextColor={placeholderTextColor}
                         secureTextEntry={secureTextEntry}
                         onFocus={() => setIsFocused(true)}
                         onBlur={() => setIsFocused(false)}
                         {...props}/>
                </View>
                {error &&  (
                    <Text className='text-danger text-sm font-roboto mt-1 ml-4'>
                        {error}
                    </Text>
                )}
            </View>
        </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

export default Textbox
