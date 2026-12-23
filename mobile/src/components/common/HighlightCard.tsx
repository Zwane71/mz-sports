import { View, Text, Pressable, Image } from 'react-native';
import type { Video } from '@/types';
import { COLORS } from '@/constants/colors';

interface HighlightCardProps {
  video: Video;
  onPress: () => void;
}

export default function HighlightCard({
  video,
  onPress,
}: HighlightCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        width: 230,
        marginRight: 14,
        backgroundColor: COLORS.surface,
        borderRadius: 14,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: 130,
          backgroundColor: COLORS.surfaceLight,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {video.thumbnail_url ? (
          <Image
            source={{ uri: video.thumbnail_url }}
            style={{
              width: '100%',
              height: '100%',
            }}
            resizeMode="cover"
          />
        ) : (
          <Text style={{ color: COLORS.primary, fontSize: 32 }}>
            ▶
          </Text>
        )}
      </View>

      <View style={{ padding: 12 }}>
        <Text
          numberOfLines={2}
          style={{
            color: COLORS.white,
            fontSize: 14,
            fontWeight: '700',
          }}
        >
          {video.title}
        </Text>

        <Text
          style={{
            color: COLORS.muted,
            fontSize: 11,
            marginTop: 6,
          }}
        >
          {video.video_type.replace('_', ' ')}
        </Text>
      </View>
    </Pressable>
  );
}