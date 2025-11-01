import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { FoodItem } from '../types';

const { width, height } = Dimensions.get('window');

interface VideoFeedItemProps {
  item: FoodItem;
  isActive: boolean;
  onAddToCart: (item: FoodItem) => void;
  onToggleLike: (itemId: string) => void;
  isLiked: boolean;
}

export default function VideoFeedItem({
  item,
  isActive,
  onAddToCart,
  onToggleLike,
  isLiked,
}: VideoFeedItemProps) {
  const videoRef = useRef<Video>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.playAsync();
        setIsPlaying(true);
      } else {
        videoRef.current.pauseAsync();
        setIsPlaying(false);
      }
    }
  }, [isActive]);

  const handlePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded && status.didJustFinish) {
      videoRef.current?.replayAsync();
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.videoContainer} onPress={handlePlayPause}>
        <Video
          ref={videoRef}
          source={{ uri: item.videoUrl }}
          style={styles.video}
          resizeMode={ResizeMode.COVER}
          isLooping
          shouldPlay={isActive}
          onPlaybackStatusUpdate={onPlaybackStatusUpdate}
        />
      </Pressable>

      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      >
        <View style={styles.infoContainer}>
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{item.restaurant.name}</Text>
            <View style={styles.restaurantDetails}>
              <Text style={styles.rating}>⭐ {item.restaurant.rating}</Text>
              <Text style={styles.deliveryTime}>
                🕐 {item.restaurant.deliveryTime}
              </Text>
              <Text style={styles.deliveryFee}>
                🚚 ${item.restaurant.deliveryFee}
              </Text>
            </View>
          </View>

          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>

          <View style={styles.actionContainer}>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              style={styles.orderButton}
              onPress={() => onAddToCart(item)}
            >
              <Text style={styles.orderButtonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.rightActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onToggleLike(item.id)}
        >
          <Text style={styles.actionIcon}>{isLiked ? '❤️' : '🤍'}</Text>
          <Text style={styles.actionText}>{item.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>127</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📤</Text>
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: '#000',
  },
  videoContainer: {
    flex: 1,
  },
  video: {
    width,
    height,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    justifyContent: 'flex-end',
  },
  infoContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  restaurantInfo: {
    marginBottom: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 6,
  },
  restaurantDetails: {
    flexDirection: 'row',
    gap: 12,
  },
  rating: {
    fontSize: 13,
    color: '#fff',
  },
  deliveryTime: {
    fontSize: 13,
    color: '#fff',
  },
  deliveryFee: {
    fontSize: 13,
    color: '#fff',
  },
  foodName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#ddd',
    marginBottom: 20,
    lineHeight: 20,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  priceContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  orderButton: {
    flex: 1,
    backgroundColor: '#FF6B6B',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  orderButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  rightActions: {
    position: 'absolute',
    right: 12,
    bottom: 120,
    gap: 24,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
});
