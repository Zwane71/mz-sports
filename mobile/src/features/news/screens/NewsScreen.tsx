import { View, Text, ScrollView, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';

import { getNewsBySlug } from '@/services/news.service';
import { LoadingState, EmptyState } from '@/components/common';
import { COLORS } from '@/constants/colors';

export default function NewsDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const {
    data: article,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['news', slug],
    queryFn: () => getNewsBySlug(slug),
    enabled: !!slug,
  });
  console.log('Article:', article);

  if (isLoading) {
    return <LoadingState message="Loading article..." />;
  }

  if (isError || !article) {
    return (
      <EmptyState
        icon="!"
        title="Article unavailable"
        message="We couldn't load this news article."
      />
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      contentContainerStyle={{ padding: 20 }}
    >
      {article.featured_image ? (
        <Image
          source={{ uri: article.featured_image }}
          style={{
            width: '100%',
            height: 220,
            borderRadius: 14,
            marginBottom: 20,
          }}
          resizeMode="cover"
        />
      ) : null}

      <Text
        style={{
          color: COLORS.white,
          fontSize: 24,
          fontWeight: '800',
        }}
      >
        {article.title}
      </Text>

      <Text
        style={{
          color: COLORS.muted,
          fontSize: 12,
          marginTop: 12,
          marginBottom: 20,
        }}
      >
        {article.author || 'Mz Sports'}
        {article.published_at
          ? ` · ${new Date(article.published_at).toLocaleDateString()}`
          : ''}
      </Text>

      <Text
        style={{
          color: COLORS.white,
          fontSize: 15,
          lineHeight: 25,
        }}
      >
        {article.content}
      </Text>
    </ScrollView>
  );
}