
import React from 'react';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { styles } from '@/features/home/styles/home.styles';
const sports = ['Football', 'Rugby', 'Basketball', 'Volleyball'];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              MZ <Text style={styles.logoAccent}>SPORTS</Text>
            </Text>
            <Text style={styles.tagline}>SHEBELLA PAPALI EOHLE</Text>
          </View>

          <Pressable style={styles.profileButton}>
            <Text style={styles.profileIcon}>👤</Text>
          </Pressable>
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.greeting}>WELCOME BACK</Text>
          <Text style={styles.heading}>
            Feel the game.{' '}
            <Text style={styles.headingAccent}>Live the moment.</Text>
          </Text>
        </View>

        {/* Featured match */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>FEATURED MATCH</Text>
            <Text style={styles.liveLabel}>UPCOMING</Text>
          </View>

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

        {/* Sports categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>EXPLORE SPORTS</Text>
            <Text style={styles.viewAll}>VIEW ALL</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {sports.map((sport, index) => (
              <Pressable key={sport} style={styles.sportCard}>
                <Text style={styles.sportIcon}>
                  {['⚽', '🏉', '🏀', '🏐'][index]}
                </Text>
                <Text style={styles.sportName}>{sport}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Highlights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>LATEST HIGHLIGHTS</Text>
            <Text style={styles.viewAll}>VIEW ALL</Text>
          </View>

          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>▶</Text>
            <Text style={styles.emptyTitle}>The action starts here</Text>
            <Text style={styles.emptyText}>
              Match highlights and unforgettable moments will appear here.
            </Text>
          </View>
        </View>

        {/* News */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>LATEST NEWS</Text>
            <Text style={styles.viewAll}>VIEW ALL</Text>
          </View>

          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📰</Text>
            <Text style={styles.emptyTitle}>Stay in the game</Text>
            <Text style={styles.emptyText}>
              Sports news, updates and stories from across Lesotho.
            </Text>
          </View>
        </View>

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

