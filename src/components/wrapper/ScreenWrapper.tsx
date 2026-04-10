import React, { ReactNode } from 'react'
import { StyleProp, StyleSheet, ViewStyle } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale } from 'react-native-size-matters';

interface ScreenWrapperProps {
    children: ReactNode;
    edges?: ('top' | 'bottom' | 'left' | 'right')[];
    containerStyles?: StyleProp<ViewStyle>;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, edges = ['top', 'bottom', 'left', 'right'], containerStyles}) => {
    const { theme } = useTheme();
    return (
        <SafeAreaView style={[styles.container, containerStyles, {backgroundColor: theme.background}]}  edges={edges}>
            {children}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: moderateScale(15),
        paddingTop: moderateScale(15)
    }
})
