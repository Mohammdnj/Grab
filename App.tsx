import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Alert } from 'react-native';
import FeedScreen from './src/screens/FeedScreen';
import CartScreen from './src/screens/CartScreen';
import { CartItem, FoodItem } from './src/types';

const Tab = createBottomTabNavigator();

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleAddToCart = (foodItem: FoodItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.foodItem.id === foodItem.id
      );

      if (existingItem) {
        Alert.alert(
          'Added to Cart',
          `${foodItem.name} quantity increased!`,
          [{ text: 'OK' }]
        );
        return prevCart.map((item) =>
          item.foodItem.id === foodItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      Alert.alert(
        'Added to Cart',
        `${foodItem.name} has been added to your cart!`,
        [{ text: 'OK' }]
      );
      return [...prevCart, { foodItem, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.foodItem.id === itemId) {
            const newQuantity = item.quantity + change;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.foodItem.id !== itemId)
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Cart Empty', 'Please add items to your cart first.');
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + item.foodItem.price * item.quantity,
      0
    );

    Alert.alert(
      'Order Placed!',
      `Your order of $${total.toFixed(2)} has been placed successfully!\n\nYour delicious food is on its way! 🎉`,
      [
        {
          text: 'OK',
          onPress: () => setCart([]),
        },
      ]
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tab.Screen name="Feed">
          {(props) => (
            <FeedScreen
              {...props}
              cart={cart}
              onAddToCart={handleAddToCart}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Cart">
          {(props) => (
            <CartScreen
              {...props}
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
