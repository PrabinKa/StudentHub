import React, { ReactNode } from 'react'
import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale } from 'react-native-size-matters';

interface ScreenWrapperProps {
    children: ReactNode;
    edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, edges = ['top', 'bottom', 'left', 'right'], }) => {
    const { theme } = useTheme();
    return (
        <SafeAreaView style={[styles.container, {backgroundColor: theme.background}]}  edges={edges}>
            {children}
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: moderateScale(15)
    }
})
