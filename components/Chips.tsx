import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface ChipsProps {
    label: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
}
const Chips: React.FC<ChipsProps> = ({ label, onPress, style, textStyle}) => {
  return (
    <TouchableOpacity
        style={[styles.chip, style]}
        onPress={onPress}
    >
        <Text style={[styles.chipText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  )
}

export default Chips

const styles = StyleSheet.create({
    chip: {
        backgroundColor: 'accent-100',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginTop: 10,
        marginBottom: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#1D9DD9',
        borderWidth: 1,

    },
    chipText: {
        color: '#1D9DD9',
        fontSize: 14,
        fontFamily: 'roboto-medium',
    },
});