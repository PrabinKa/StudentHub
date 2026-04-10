import React, { useState } from 'react'
import { StyleSheet, Switch, Text, View } from 'react-native'
import { AppModal, ButtonComponent, ScreenWrapper, SettingsButton } from '../../components'
import { moderateScale } from 'react-native-size-matters'
import { getFontSize } from '../../theme/fonts'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { colors } from '../../theme/colors'


const SettingsScreen = () => {
    const { isDarkMode, theme, toggleTheme, isSystemTheme, systemTheme } = useTheme();
    const { logout } = useAuth();
    const [logoutModalVisible, setLogoutModalVisible] = useState(false);

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.textPrimary }]}>Settings</Text>
            </View>
            <View style={styles.contentWrapper}>
                <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
                    Appearance
                </Text>

                <View
                    style={[
                        styles.settingRow,
                        {
                            backgroundColor: isDarkMode ? theme.card : colors.blue100,
                        },
                    ]}
                >
                    <Text style={[styles.settingLabel, { color: theme.textSecondary }]}>
                        Dark Mode
                    </Text>

                    <Switch
                        value={isDarkMode}
                        onValueChange={toggleTheme}
                        thumbColor={isDarkMode ? colors.blue600 : colors.gray700}
                        trackColor={{
                            false: colors.gray900,
                            true: colors.blue400,
                        }}
                    />
                </View>
            </View>

            <View style={styles.contentWrapper}>
                <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
                    Theme Settings
                </Text>
                <SettingsButton
                    label="Light"
                    icon="bulb-outline"
                    isActive={!isDarkMode && !isSystemTheme}
                    onPress={() => {
                        toggleTheme(false);
                    }}
                />
                <SettingsButton
                    label="Dark"
                    icon="moon-outline"
                    isActive={isDarkMode && !isSystemTheme}
                    onPress={() => {
                        toggleTheme(true);
                    }}
                />
                <SettingsButton
                    label="System"
                    icon="settings-outline"
                    isActive={isSystemTheme}
                    onPress={() => {
                        systemTheme();
                    }}
                />
            </View>
            <View style={styles.logoutButtonWrapper} >
                <ButtonComponent label='Logout' onPress={() => { setLogoutModalVisible(true) }} icon='log-out-outline' containerStyle={{ backgroundColor: theme.error }} />
            </View>
            <AppModal
                isVisible={logoutModalVisible}
                message="Are you sure you want to logout?"
                type="info"
                isDarkMode={isDarkMode}
                onCancel={() => setLogoutModalVisible(false)}
                onConfirm={() => {
                    setLogoutModalVisible(false);
                    logout();
                }}
            />
        </ScreenWrapper>
    )
}

export default SettingsScreen

const styles = StyleSheet.create({
    header: {
        marginBottom: moderateScale(16),
    },
    title: {
        fontSize: getFontSize(28),
        fontWeight: '700',
    },
    contentWrapper: {
        paddingTop: moderateScale(20),
        gap: moderateScale(16),
    },
    sectionTitle: {
        fontSize: getFontSize(16),
        fontWeight: '600',
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: moderateScale(14),
        paddingVertical: moderateScale(4),
        borderRadius: 12,
    },
    settingLabel: {
        fontSize: getFontSize(14),
        fontWeight: '600',
    },
    logoutButtonWrapper: {
        marginTop: 'auto',
        paddingBottom: moderateScale(20)
    }
})