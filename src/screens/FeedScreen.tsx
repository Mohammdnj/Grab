import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ViewToken,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import VideoFeedItem from '../components/VideoFeedItem';
import { foodItems } from '../data/foodItems';
import { FoodItem, CartItem } from '../types';

const { height } = Dimensions.get('window');

interface FeedScreenProps {
  navigation: any;
  cart: CartItem[];
  onAddToCart: (item: FoodItem) => void;
}

export default function FeedScreen({ navigation, cart, onAddToCart }: FeedScreenProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [likedItems, setLikedItems] = useState<Set<string>>(new Set());
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveVideoIndex(viewableItems[0].index || 0);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 80,
  }).current;

  const toggleLike = (itemId: string) => {
    setLikedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {cartItemCount > 0 && (
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
          </View>
        </TouchableOpacity>
      )}

      <FlatList
        ref={flatListRef}
        data={foodItems}
        renderItem={({ item, index }) => (
          <VideoFeedItem
            item={item}
            isActive={index === activeVideoIndex}
            onAddToCart={onAddToCart}
            onToggleLike={toggleLike}
            isLiked={likedItems.has(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        removeClippedSubviews
        maxToRenderPerBatch={2}
        windowSize={3}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  cartButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(255,107,107,0.9)',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  cartIcon: {
    fontSize: 28,
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#fff',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  cartBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
});
