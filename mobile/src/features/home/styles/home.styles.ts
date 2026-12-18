
import { COLORS } from '@/constants/colors';
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logoAccent: {
    color: COLORS.primary,
  },
  tagline: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 3,
  },
  profileButton: {
    backgroundColor: COLORS.surface,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 19,
  },
  welcome: {
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 25,
  },
  greeting: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 9,
  },
  heading: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: '800',
    lineHeight: 35,
  },
  headingAccent: {
    color: COLORS.primary,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  liveLabel: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  viewAll: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  matchCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  matchCompetition: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  teams: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 24,
  },
  team: {
    alignItems: 'center',
    gap: 9,
  },
  teamBadge: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamInitial: {
    color: COLORS.primary,
    fontSize: 23,
    fontWeight: '900',
  },
  teamName: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  matchCentre: {
    alignItems: 'center',
  },
  vs: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '900',
  },
  matchTime: {
    color: COLORS.muted,
    fontSize: 8,
    marginTop: 5,
  },
  matchFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  matchFooterText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  arrow: {
    color: COLORS.primary,
    fontSize: 17,
  },
  demoNote: {
    color: COLORS.muted,
    fontSize: 10,
    marginHorizontal: 22,
    marginTop: 8,
  },
  sportCard: {
    width: 125,
    height: 105,
    marginLeft: 15,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    justifyContent: 'space-between',
  },
  sportIcon: {
    fontSize: 28,
  },
  sportName: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  emptyCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    padding: 23,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyIcon: {
    color: COLORS.primary,
    fontSize: 27,
    marginBottom: 12,
  },
  emptyTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 7,
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerLogo: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footerText: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 7,
  },
});
