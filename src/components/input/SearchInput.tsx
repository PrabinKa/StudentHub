import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';

interface SearchInputProps {
    searchQuery: string;
    setSearchQuery: (string) => void;
}


export const SearchInput: React.FC<SearchInputProps> = ({
    searchQuery,
    setSearchQuery
}) => {
    const { theme } = useTheme();
    return (
        <View style={styles.searchContainer}>
            <View style={[styles.searchInputContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Ionicons name="search" size={moderateScale(20)} color={theme.textSecondary} />
                <TextInput
                    style={[styles.textInput, { color: theme.textPrimary }]}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search by name..."
                    placeholderTextColor={theme.textSecondary}
                />
                {searchQuery ? (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={moderateScale(20)} color={theme.textSecondary} />
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    searchContainer: {
        marginBottom: moderateScale(12),
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: moderateScale(12),
        paddingVertical: verticalScale(10),
        borderRadius: moderateScale(12),
        borderWidth: 1,
        gap: moderateScale(8),
    },
    textInput: {
        flex: 1,
        fontSize: getFontSize(14),
        padding: 0,
    },
})