import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    runOnJS,
} from 'react-native-reanimated';
import Card from './Card';
import { CARD_WIDTH, CARD_HEIGHT } from '../data/cards';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;
const ROTATION_RANGE = 60; // Max rotation in degrees

const AnimatedCard = ({ card, onSwipe, index }) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
        })
        .onEnd((event) => {
            const isSwiped = Math.abs(event.translationX) > SWIPE_THRESHOLD;

            if (isSwiped) {
                // Determine the direction of the swipe
                const direction = event.translationX > 0 ? 1 : -1;
                const exitTranslation = direction * SCREEN_WIDTH;

                // Animate the card off the screen
                translateX.value = withSpring(exitTranslation, { velocity: event.velocityX });
                translateY.value = withSpring(event.translationY, { velocity: event.velocityY });

                // Call the onSwipe function on the JS thread after the animation is complete
                runOnJS(onSwipe)(card.id, direction);

            } else {
                // Snap back to the center
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => {
        const scale = interpolate(
            index,
            [0, 1, 2],
            [1, 0.95, 0.9],
            'clamp'
        );

        const rotateZ = interpolate(
            translateX.value,
            [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
            [-ROTATION_RANGE, 0, ROTATION_RANGE],
            'clamp'
        );

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value },
                { rotateZ: `${rotateZ}deg` },
                { scale: scale },
            ],
        };
    });

    const likeOpacity = useAnimatedStyle(() => {
        const opacity = interpolate(
            translateX.value,
            [0, SWIPE_THRESHOLD],
            [0, 1],
            'clamp'
        );
        return { opacity };
    });

    const nopeOpacity = useAnimatedStyle(() => {
        const opacity = interpolate(
            translateX.value,
            [-SWIPE_THRESHOLD, 0],
            [1, 0],
            'clamp'
        );
        return { opacity };
    });

    return (
        <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.animatedCard, animatedStyle]}>
                <Card name={card.name} color={card.color} />
                
                {/* LIKE Stamp */}
                <Animated.View style={[styles.likeContainer, likeOpacity]}>
                    <Text style={[styles.stampText, { color: '#10B981' }]}>LIKE</Text>
                </Animated.View>

                {/* NOPE Stamp */}
                <Animated.View style={[styles.nopeContainer, nopeOpacity]}>
                    <Text style={[styles.stampText, { color: '#FF5864' }]}>NOPE</Text>
                </Animated.View>
            </Animated.View>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    animatedCard: {
        position: 'absolute',
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
    },
    likeContainer: {
        position: 'absolute',
        top: 40,
        left: 40,
        padding: 10,
        borderWidth: 4,
        borderRadius: 5,
        borderColor: '#10B981',
        transform: [{ rotate: '-30deg' }],
    },
    nopeContainer: {
        position: 'absolute',
        top: 40,
        right: 40,
        padding: 10,
        borderWidth: 4,
        borderRadius: 5,
        borderColor: '#FF5864',
        transform: [{ rotate: '30deg' }],
    },
    stampText: {
        fontSize: 32,
        fontWeight: 'bold',
    },
});

export default AnimatedCard;
