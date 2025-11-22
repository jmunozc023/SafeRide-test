import CustomButton from '@/components/CustomButton'
import Textbox from '@/components/Textbox'
import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import RNPickerSelect from 'react-native-picker-select'
import { SafeAreaView } from 'react-native-safe-area-context'

const Register = () => {
    const [selectedValue, setSelectedValue] = useState(null);

    const placeholder = {
        label: 'Selecciona una compañía',
        value: null,
    };
    const items = [
        { label: 'Compañía A', value: 'company_a' },
        { label: 'Compañía B', value: 'company_b' },
        { label: 'Compañía C', value: 'company_c' },
    ]
    return (
        <SafeAreaView className='bg-primary-300 h-full'>
            <ScrollView contentContainerClassName='pb-6 items-center'>
                <View className='px-6 w-full mt-10'>
                    <Text className='text-accent-100 font-roboto-bold text-2xl text-center mb-3'>
                        Pantalla de registro
                    </Text>
                    <Textbox
                        label='Nombre completo'
                        placeholder='Ingresa tu nombre completo'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Textbox
                        label='Nombre de usuario'
                        placeholder='Ingresa tu nombre de usuario'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Textbox
                        label='Correo electrónico'
                        placeholder='Ingresa tu correo electrónico'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Textbox
                        label='Contraseña'
                        secureTextEntry={true}
                        placeholder='Ingresa tu contraseña'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Textbox
                        label='Confirmar contraseña'
                        secureTextEntry={true}
                        placeholder='Confirma tu contraseña'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Textbox
                        label='Teléfono'
                        placeholder='Ingresa tu número de teléfono'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <Text className='text-accent-100 font-roboto-medium mb-1 mt-4'>Compañía</Text>
                    <RNPickerSelect
                        placeholder={placeholder}
                        items={items}
                        onValueChange={(value) => setSelectedValue(value)}
                        value={selectedValue} />
                    <Textbox
                        label='Horario de trabajo'
                        placeholder='Ingresa tu horario de trabajo'
                        labelStyle='text-accent-100'
                        containerStyle='bg-accent-100'
                        inputStyle='text-black-300'
                    />
                    <CustomButton
                        title='Registrarse'
                        onPress={() => {}}
                        variant='primary'
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default Register

const styles = StyleSheet.create({})