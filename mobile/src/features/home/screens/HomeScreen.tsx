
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

import {
  AppHeader,
  SectionHeader,
  EmptyState,
} from '@/components/common';

import { styles } from '@/features/home/styles/home.styles';

const sports = ['Football', 'Rugby', 'Basketball', 'Volleyball'];
const sportIcons = ['⚽', '🏉', '🏀', '🏐'];

export default function HomeScreen() {

  const { user } = useAuth();

const displayName =
  user?.first_name || user?.username || 'Fan';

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

          <View style={styles.matchCard}>
            <Text style={styles.matchCompetition}>
              LESOTHO PREMIER LEAGUE
            </Text>

            <View style={styles.teams}>
              <View style={styles.team}>
                <View style={styles.teamBadge}>
                  <Text style={styles.teamInitial}>M</Text>
                </View>
                <Text style={styles.teamName}>MATLAMA</Text>
              </View>

              <View style={styles.matchCentre}>
                <Text style={styles.vs}>VS</Text>
                <Text style={styles.matchTime}>COMING SOON</Text>
              </View>

              <View style={styles.team}>
                <View style={styles.teamBadge}>
                  <Text style={styles.teamInitial}>L</Text>
                </View>
                <Text style={styles.teamName}>LIOLI</Text>
              </View>
            </View>

            <View style={styles.matchFooter}>
              <Text style={styles.matchFooterText}>MATCH DETAILS</Text>
              <Text style={styles.arrow}>→</Text>
            </View>
          </View>

          <Text style={styles.demoNote}>
            Sample match — official fixtures coming soon.
          </Text>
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

          <EmptyState
            icon="▶"
            title="The action starts here"
            message="Match highlights and unforgettable moments will appear here."
          />
        </View>

        {/* Latest News */}
        <View style={styles.section}>
          <SectionHeader
            title="LATEST NEWS"
            actionLabel="VIEW ALL"
          />

          <EmptyState
            icon="📰"
            title="Stay in the game"
            message="Sports news, updates and stories from across Lesotho."
          />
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
