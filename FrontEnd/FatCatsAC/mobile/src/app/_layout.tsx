import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { EventsProvider } from '../context/EventsContext';
import { ResultsProvider } from '../context/ResultsContext';
import { MembershipProvider } from '../context/MembershipContext';
import { AdminResultsProvider } from '../context/AdminResultsContext';
import { AdminMembershipProvider } from '../context/AdminMembershipContext';
import { AdministratorsProvider } from '../context/AdministratorsContext';
import * as NativeSplash from 'expo-splash-screen';
import {
  BarlowCondensed_400Regular,
  BarlowCondensed_600SemiBold,
  BarlowCondensed_700Bold,
} from '@expo-google-fonts/barlow-condensed';
import { Barlow_600SemiBold, Barlow_700Bold } from '@expo-google-fonts/barlow';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { AuthProvider } from '../context/AuthContext';
import SplashScreen from '../screens/auth/SplashScreen';

// Keep the phone's own splash visible until the fonts are ready
NativeSplash.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_400Regular,
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Barlow_600SemiBold,
    Barlow_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // Our own animated splash shows once, when the app starts
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      NativeSplash.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

       return (
    <AuthProvider>
      <EventsProvider>
        <ResultsProvider>
          <MembershipProvider>
            <AdminResultsProvider>
              <AdminMembershipProvider>
                <AdministratorsProvider>
                  <View style={{ flex: 1 }}>
                    <Stack screenOptions={{ headerShown: false }} />
                    {showSplash && (
                      <SplashScreen onFinish={() => setShowSplash(false)} />
                    )}
                  </View>
                </AdministratorsProvider>
              </AdminMembershipProvider>
            </AdminResultsProvider>
          </MembershipProvider>
        </ResultsProvider>
      </EventsProvider>
    </AuthProvider>
  );
}