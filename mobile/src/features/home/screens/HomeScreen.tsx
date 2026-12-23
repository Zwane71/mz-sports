
import React from 'react';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';
import { getMatches } from '@/services/matches.service';
import { getVideos } from '@/services/videos.service';

import HighlightCard from '@/components/common/HighlightCard';
import NewsCard from '@/components/common/NewsCard';
import { router } from 'expo-router';


import {
  AppHeader,
  SectionHeader,
  EmptyState,
  LoadingState
} from '@/components/common';

import { styles } from '@/features/home/styles/home.styles';
import { getNews } from '@/services/news.service';

const sports = ['Football', 'Rugby', 'Basketball', 'Volleyball'];
const sportIcons = ['⚽', '🏉', '🏀', '🏐'];

export default function HomeScreen() {

  const { user } = useAuth();

const displayName =
  user?.first_name || user?.username || 'Fan';

const {
  data: matches = [],
  isLoading: matchesLoading,
  isError: matchesError,
} = useQuery({
  queryKey: ['matches'],
  queryFn: getMatches,
});

const featuredMatch = matches.find(
  (match) => match.is_featured,
);

const {
  data: videos = [],
  isLoading: videosLoading,
  isError: videosError,
} = useQuery({
  queryKey: ['videos'],
  queryFn: getVideos,
});

const latestHighlights = videos
  .filter(
    (video) =>
      video.status === 'PUBLISHED' &&
      video.video_type === 'HIGHLIGHT',
  )
  .slice(0, 5);


const {
  data: news = [],
  isLoading: newsLoading,
  isError: newsError,
} = useQuery({
  queryKey: ['news'],
  queryFn: getNews,
});

const latestNews = news
  .filter((article) => article.status === 'PUBLISHED')
  .slice(0, 5);
 

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <AppHeader />

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.greeting}>
            WELCOME BACK, {displayName.toUpperCase()}
          </Text>

          <Text style={styles.heading}>
            Feel the game.{' '}
            <Text style={styles.headingAccent}>
              Live the moment.
            </Text>
          </Text>
        </View>

        {/* Featured Match */}
        <View style={styles.section}>
          <SectionHeader title="FEATURED MATCH" />

          {matchesLoading ? (
            <LoadingState message="Loading featured match..." />
          ) : matchesError ? (
            <EmptyState
              icon="!"
              title="Unable to load match"
              message="Please check your connection and try again."
            />
          ) : featuredMatch ? (
            <View style={styles.matchCard}>
              <Text style={styles.matchCompetition}>
                {featuredMatch.competition_name.toUpperCase()}
              </Text>

              <View style={styles.teams}>
                <View style={styles.team}>
                  <View style={styles.teamBadge}>
                    <Text style={styles.teamInitial}>
                      {featuredMatch.home_team_name.charAt(0)}
                    </Text>
                  </View>

                  <Text style={styles.teamName}>
                    {featuredMatch.home_team_name.toUpperCase()}
                  </Text>
                </View>

                <View style={styles.matchCentre}>
                  <Text style={styles.vs}>
                    {featuredMatch.status === 'LIVE' ||
                    featuredMatch.status === 'COMPLETED'
                      ? `${featuredMatch.home_score ?? 0} - ${featuredMatch.away_score ?? 0}`
                      : 'VS'}
                  </Text>

                  <Text style={styles.matchTime}>
                    {featuredMatch.status === 'LIVE'
                      ? 'LIVE NOW'
                      : featuredMatch.status === 'COMPLETED'
                        ? 'FULL TIME'
                        : new Date(featuredMatch.start_time).toLocaleString()}
                  </Text>
                </View>

                <View style={styles.team}>
                  <View style={styles.teamBadge}>
                    <Text style={styles.teamInitial}>
                      {featuredMatch.away_team_name.charAt(0)}
                    </Text>
                  </View>

                  <Text style={styles.teamName}>
                    {featuredMatch.away_team_name.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View style={styles.matchFooter}>
                <Text style={styles.matchFooterText}>
                  MATCH DETAILS
                </Text>
                <Text style={styles.arrow}>→</Text>
              </View>
            </View>
          ) : (
            <EmptyState
              icon="🏟️"
              title="No featured match"
              message="Featured matches will appear here when they are available."
            />
          )}
        </View>

        {/* Sports Categories */}
        <View style={styles.section}>
          <SectionHeader
            title="EXPLORE SPORTS"
            actionLabel="VIEW ALL"
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {sports.map((sport, index) => (
              <Pressable key={sport} style={styles.sportCard}>
                <Text style={styles.sportIcon}>
                  {sportIcons[index]}
                </Text>
                <Text style={styles.sportName}>{sport}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

       {/* Latest Highlights */}
      <View style={styles.section}>
        <SectionHeader
          title="LATEST HIGHLIGHTS"
          actionLabel="VIEW ALL"
        />

        {videosLoading ? (
          <LoadingState message="Loading highlights..." />
        ) : videosError ? (
          <EmptyState
            icon="!"
            title="Unable to load highlights"
            message="Please check your connection and try again."
          />
        ) : latestHighlights.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {latestHighlights.map((video) => (
              <HighlightCard
                key={video.id}
                video={video}
                onPress={() => router.push('/watch')}
              />
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="▶"
            title="No highlights yet"
            message="Published match highlights will appear here."
          />
        )}
      </View>
        {/* Latest News */}
      <View style={styles.section}>
        <SectionHeader
          title="LATEST NEWS"
          actionLabel="VIEW ALL"
        />

        {newsLoading ? (
          <LoadingState message="Loading news..." />
        ) : newsError ? (
          <EmptyState
            icon="!"
            title="Unable to load news"
            message="Please check your connection and try again."
          />
        ) : latestNews.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
                      >
            {latestNews.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onPress={() => {
                  router.push({
                    pathname: '/news/[slug]',
                    params: {
                      slug: article.slug,
                    },
                  });
                }}
              />
            ))}
          </ScrollView>
        ) : (
          <EmptyState
            icon="📰"
            title="No news available"
            message="Published sports news and updates will appear here."
          />
        )}
      </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerLogo}>MZ SPORTS</Text>

          <Text style={styles.footerText}>
            Shebella Papali Eohle · Watch Every Game
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
