import { tarotCards } from "@/data/tarotCards";
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

export default function TarotCardSingle() {

    const { id } = useLocalSearchParams<{ id: string }>();
    const card = tarotCards.find((item) => item.id === id);

    if (!card) {
        return <Text style={styles.whiteText}>Card not found</Text>;
    }

    return(       
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.whiteText}>{card.name}</Text>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingTop: 20,
        paddingBottom: 40,
        paddingHorizontal: 16,
    },
    whiteText: {
        color: '#fff',
    },
})