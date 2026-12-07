import { StyleSheet, Text, View } from 'react-native';

export default function DailyTarot() {
    return (
        <View style={styles.container}>
            <Text style={styles.whiteText}>Daily Tarot page</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    whiteText: {
        color: '#fff',
    },
});