import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { navigationRef } from '../../utils/navigationRef';
import { useTheme } from '../../context/ThemeContext';
import { getFontSize } from '../../theme/fonts';
import { moderateScale } from 'react-native-size-matters';
import { getData } from '../../utils/storage';

interface SplashScreenProps {
    navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const { theme } = useTheme();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = await getData<string>('authToken');

                if (token) {
                    navigationRef.reset({
                        index: 0,
                        routes: [{ name: 'MainStack' }],
                    });
                } else {
                    navigationRef.reset({
                        index: 0,
                        routes: [{ name: 'AuthStack' }],
                    });
                }
            } catch (error) {
                console.log(error);
                navigationRef.reset({
                    index: 0,
                    routes: [{ name: 'AuthStack' }],
                });
            }
        };

        checkAuth();
    }, [navigation]);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.content}>
                <Text style={[styles.title, { color: theme.textPrimary }]}>Student Hub</Text>
                <ActivityIndicator
                    size="large"
                    color={theme.textPrimary}
                    style={styles.loader}
                />
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    title: {
        fontSize: getFontSize(24),
        fontWeight: '700',
        marginBottom: moderateScale(20),
    },
    loader: {
        marginTop: moderateScale(10),
    }
});
