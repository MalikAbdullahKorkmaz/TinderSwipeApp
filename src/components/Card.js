import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CARD_WIDTH, CARD_HEIGHT } from '../data/cards';

const Card = ({ name, color }) => {
    return (
        <View style={[styles.card, { backgroundColor: color }]}>
            <Text style={styles.text}>{name}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute', // Essential for stack layout
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    text: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
    },
});

export default Card;
