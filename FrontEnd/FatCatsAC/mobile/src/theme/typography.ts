import { Platform } from 'react-native';
export const typography = {
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
  },

  sectionHeading: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 20,
  },

  cardHeading: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
  },

  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },

  bodyMedium: {
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
  },

  secondary: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
  },

  secondaryMedium: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
  },

  secondarySemiBold: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },

  small: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
  },

  label: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
  },

  // Welcome screen (from Figma)
  brandLabel: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 14,
    letterSpacing: 3.08,
    textTransform: 'uppercase' as const,
  },

  brandTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 36,
    letterSpacing: 1.44,
    lineHeight: 45,
  },

  tagline: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 23,
  },

  button: {
    fontFamily: 'Barlow_600SemiBold',
    fontSize: 16,
  },
    // Login screen (from Figma)
  screenTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 30,
    letterSpacing: 0.9,
  },

  fieldLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
  },

  input: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
  },

  smallMedium: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
  },

  prototypeLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    letterSpacing: 1.44,
    textTransform: 'uppercase' as const,
  },

  roleTitle: {
    fontFamily: 'Barlow_700Bold',
    fontSize: 14,
  },

    // Join Fat Cats screen (from Figma)
  eyebrow: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    letterSpacing: 2.16,
    textTransform: 'uppercase' as const,
  },

  headerTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 24,
    lineHeight: 30,
  },

  stepTitle: {
    fontFamily: 'Barlow_600SemiBold',
    fontSize: 14,
  },

  noticeTitle: {
    fontFamily: 'Barlow_600SemiBold',
    fontSize: 12,
  },

  noticeBody: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 19.5,
  },

  closedTitle: {
    fontFamily: 'Barlow_700Bold',
    fontSize: 16,
  },

  
  // Application form
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },

  
  // Application Submitted screen (from Figma)
  successTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 30,
    letterSpacing: 0.6,
  },

  successBody: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 24,
  },

  statusTitle: {
    fontFamily: 'Barlow_700Bold',
    fontSize: 14,
  },

  nextStepsLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
  },

  stepCircle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 12,
  },
  
  // Register screen
  smallBold: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
  },
  
  
  // Member Home (from Figma)
  memberName: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 24,
    letterSpacing: 0.48,
  },

  statValue: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 16,
    letterSpacing: 0.32,
  },

  sectionTitle: {
    fontFamily: 'Barlow_700Bold',
    fontSize: 16,
  },

  dateDay: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 20,
    lineHeight: 22,
  },

  dateMonth: {
    fontFamily: 'BarlowCondensed_400Regular',
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },

  pillValue: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 12,
    letterSpacing: 0.24,
  },

  bodySmall: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 18,
  },

  badgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 10,
  },

  
  // Splash screen (from Figma)
  splashLabel: {
    fontFamily: 'BarlowCondensed_400Regular',
    fontSize: 14,
    letterSpacing: 3.5,
    textTransform: 'uppercase' as const,
  },

  splashTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 36,
    lineHeight: 36,
    letterSpacing: 1.8,
  },

  splashTagline: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    letterSpacing: 1.12,
  },

  
  // Events and tab screens (from Figma)
  tabTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: 0.48,
  },

  eventBannerTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.4,
  },

  condensedHeading: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 16,
    lineHeight: 20,
  },

  dateDaySmall: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 18,
    lineHeight: 18,
  },

  
  // Results (from Figma)
  pbTime: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.4,
  },

  statCardValue: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 20,
    lineHeight: 24,
  },

  rowTime: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 14,
    lineHeight: 18,
  },

  secondaryBold: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
  },

  
  // Notifications, Achievements and Profile (from Figma)
  groupLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },

  avatarInitials: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 30,
    lineHeight: 36,
  },

  memberCardName: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 1,
  },

  cardEyebrow: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    letterSpacing: 2.4,
    textTransform: 'uppercase' as const,
  },

  pbBadge: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
  },

  
  // Membership screens (from Figma)
  cardNumber: {
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
    fontSize: 12,
    letterSpacing: 1.6,
  },

  feeAmount: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 22,
  },
};
