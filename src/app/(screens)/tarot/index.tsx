import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

export default function DailyTarot() {
    return (
        <View style={styles.container}>

            {/* Stand ka dabba: shakal hamesha image jaisi */}
            <View style={styles.standBox}>
                <Image
                    source={require('@/assets/images/tarot_card_stand_img.png')}
                    style={styles.standImage}
                />
                {/* Card ka dabba */}
                <Pressable 
                    style={styles.cardBox}
                    onPress={() => router.navigate({
                            pathname: '/tarot/card/[id]',
                            params: { id: '1' },
                    })}
                    >
                    <Image
                        source={require('@/assets/images/tarot_card_img.png')}
                        style={styles.cardImage}
                    />
                </Pressable>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    cardBox: {
        position: 'absolute',
        width: '50%',
        aspectRatio: 694 / 947,
        left: '25%',
        bottom: '40%',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    standBox: {
        width: '100%',
        aspectRatio: 1024 / 2048,
        maxHeight: '100%',
        alignSelf: 'center',
    },
    standImage: {
        width: '100%',
        height: '100%',
    },
});