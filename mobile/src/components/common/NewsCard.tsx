import { View, Text, Image, Pressable } from 'react-native';
import type { NewsArticle } from '@/types';
import { COLORS } from '@/constants/colors';

interface NewsCardProps {
  article: NewsArticle;
  onPress: () => void;
}

export default function NewsCard({
  article,
  onPress,
}: NewsCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        width: 260,
        marginRight: 14,
        backgroundColor: COLORS.surface,
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      {article.featured_image ? (
        <Image
          source={{ uri: article.featured_image }}
          style={{
            width: '100%',
            height: 140,
          }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={{
            height: 140,
            backgroundColor: COLORS.surfaceLight,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: COLORS.primary, fontSize: 30 }}>
            📰
          </Text>
        </View>
      )}

      <View style={{ padding: 12 }}>
        <Text
          numberOfLines={2}
          style={{
            color: COLORS.white,
            fontSize: 15,
            fontWeight: '700',
          }}
        >
          {article.title}
        </Text>

        <Text
          numberOfLines={2}
          style={{
            color: COLORS.muted,
            fontSize: 12,
            marginTop: 7,
          }}
        >
          {article.summary}
        </Text>
      </View>
    </Pressable>
  );
}