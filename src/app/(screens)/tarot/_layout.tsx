import { Stack } from 'expo-router';
import { ImageBackground, StyleSheet } from 'react-native';

import CustomPageHeader from '@/components/layout/CustomPageHeader';

export default function TarotLayout() {
    return (
        <ImageBackground
            source={require('@/assets/images/tarot_card_bg_img_two.png')}
            style={styles.background}
            resizeMode="cover"
        >
            <Stack
                screenOptions={{
                    header: ({ options, route }) => (
                        <CustomPageHeader title={options.title ?? route.name} />
                    ),
                    contentStyle: { backgroundColor: 'transparent' },
                }}
            >
                <Stack.Screen name="index" options={{ title: 'Daily Tarot' }} />
                <Stack.Screen name="card/[id]" options={{ title: 'Daily Tarot' }} />
            </Stack>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: '#0C0B12',
    },
});