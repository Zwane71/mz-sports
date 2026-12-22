
import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    color: COLORS.primary,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
  },
  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    color: COLORS.background,
    fontSize: 30,
    fontWeight: '800',
  },
  name: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  role: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 18,
  },
  detailRow: {
    marginBottom: 18,
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 5,
  },
  value: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
});
