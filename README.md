# TinderSwipeApp

A simple Tinder-like card swiping application built with React Native, Expo, `react-native-reanimated`, and `react-native-gesture-handler`.

This project was created to meet the following requirements:
- Display at least three cards in a stack layout.
- The top card can be swiped left and right.
- Left and right swipes must have different behaviors (NOPE/LIKE).
- Use `react-native-reanimated` and `react-native-gesture-handler`.
- The animations must run smoothly and responsively.

## Features

- **Smooth Swiping:** Uses `react-native-reanimated` for fluid, native-driven animations.
- **Stack Effect:** Cards are displayed in a stack, with the next card scaling up as the top card is swiped away.
- **Visual Feedback:** Displays "LIKE" (green) and "NOPE" (red) stamps based on the swipe direction.
- **Card Removal:** Swiped cards are removed from the stack, and the next card becomes the top card.

## Installation and Setup

### Prerequisites

- Node.js (LTS recommended)
- pnpm (or npm/yarn)
- Expo Go app on your mobile device (for testing)

### Steps

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/MalikAbdullahKorkmaz/TinderSwipeApp.git
    cd TinderSwipeApp
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    # or npm install
    ```

3.  **Start the application:**
    ```bash
    npx expo start
    ```

4.  **Run the App:**
    *   Scan the QR code displayed in the terminal using the **Expo Go** app on your phone.
    *   Alternatively, press `w` in the terminal to run it in your web browser (Note: Mobile performance is superior).

## Usage Demo

The application starts with a stack of cards. Drag the top card left or right.

- **Swipe Right:** Indicates a "LIKE". The card flies off to the right, and a green "LIKE" stamp appears during the swipe.
- **Swipe Left:** Indicates a "NOPE". The card flies off to the left, and a red "NOPE" stamp appears during the swipe.

The card behind the swiped card automatically scales up to become the new top card.

## Video Demonstration

*(Since direct video recording is not possible, you can record a short video of the app running on your phone and upload it to the repository.)*

**To record your own demo:**
1.  Run the app on your mobile device using Expo Go.
2.  Use your phone's built-in screen recorder to capture a short clip of you swiping the cards left and right.
3.  Upload the video file (e.g., `demo.mp4`) to the root of this repository.

## Deployment

The application is primarily designed for mobile platforms (iOS/Android).

To deploy the web version permanently, you can use a service like Vercel or Netlify, linking it to this GitHub repository.

**Live Web Demo:**
*(Deployment URL will be added here after the next step.)*
