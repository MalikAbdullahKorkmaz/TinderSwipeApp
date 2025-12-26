import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AnimatedCard from '../components/AnimatedCard';
import { CARDS, CARD_WIDTH, CARD_HEIGHT } from '../data/cards';

const { width, height } = Dimensions.get('window');

const SwipeScreen = () => {
    const [cards, setCards] = useState(CARDS);

    const handleSwipe = (swipedCardId, direction) => {
        // direction: 1 for right swipe (like), -1 for left swipe (nope)
        console.log(`Card ${swipedCardId} swiped ${direction === 1 ? 'RIGHT (LIKE)' : 'LEFT (NOPE)'}`);
        
        // Remove the swiped card from the state
        setCards(prevCards => prevCards.filter(card => card.id !== swipedCardId));
    };

    // Function to render the cards in a stack
    const renderCards = () => {
        return cards.slice(-3).reverse().map((card, index) => {
            const isTopCard = index === 0;
            
            return (
                <AnimatedCard
                    key={card.id}
                    card={card}
                    index={index} // Pass the index for stack animation
                    onSwipe={isTopCard ? handleSwipe : () => {}} // Only the top card is swipeable
                />
            );
        });
    };

    return (
        <GestureHandlerRootView style={styles.container}>
            <View style={styles.cardContainer}>
                {cards.length > 0 ? renderCards() : <Text style={styles.noMoreCards}>No more cards!</Text>}
            </View>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContainer: {
        width: width,
        height: height,
        alignItems: 'center',
        justifyContent: 'center',
    },
    noMoreCards: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#666',
    },
});

export default SwipeScreen;
