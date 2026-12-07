import TagDivider from '@/assets/images/tarot_card_tags_divider.svg';
import TitleDivider from '@/assets/images/tarot_titles_divider_img.svg';
import { tarotCards } from "@/data/tarotCards";
import { useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function TarotCardSingle() {

    const { id } = useLocalSearchParams<{ id: string }>();
    const card = tarotCards.find((item) => item.id === id);

    if (!card) {
        return <Text style={styles.whiteText}>Card not found</Text>;
    }

    return(       
        <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Card ki image */}
            <View style={styles.cardImageBox}>
                <Image source={card.image} style={styles.cardImage} />
            </View>

            {/* Title */}
            <Text style={styles.cardTitle}>{card.name}</Text>

            {/* Golden line */}
            <TitleDivider width={166} height={8} color="#D4AF7A" style={styles.titleDivider} />

            {/* Tags */}
            <View style={styles.tagsRow}>
                {card.tags.map((tag, index) => (
                    <View key={tag} style={styles.tagItem}>
                        <Text style={styles.tagsText}>{tag}</Text>
                        {index < card.tags.length - 1 && (
                            <TagDivider width={10} height={15} color="#D4AF7A" />
                        )}
                    </View>
                ))}
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    cardImageBox: {
        width: '80%',
        aspectRatio: 715 / 1215,
        alignSelf: 'center',
        marginBottom: 20,
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tagItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginHorizontal: 4,
    },
    titleDivider:{
        alignSelf: 'center',
        marginVertical: 12,
    },
    cardTitle: {
        fontFamily: 'Cinzel_400Regular',
        fontSize: 26,
        color: '#F3E6D0',
        textAlign: 'center',
    },
    tagsText: {
        fontFamily: 'Cinzel_400Regular',
        fontSize: 15,
        color: '#F3E6D0',
        textAlign: 'center',
    },
    scrollContent: {
        paddingTop: 20,
        paddingBottom: 40,
        paddingHorizontal: 16,
    },
    whiteText: {
        color: '#fff',
    },
})