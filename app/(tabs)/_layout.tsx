import { HapticTab } from '@/components/haptic-tab';
import { ASSETS } from '@/constants/assets';
import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image, View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#fff',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#262626',
          height: 100,
          paddingBottom: 40,
          paddingTop: 10,
        },
        tabBarShowLabel: false,
      }}>

      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather size={26} name="home" color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ color }) => <Feather size={26} name="search" color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
      />
      <Tabs.Screen
        name="share"
        options={{
          title: 'Share',
          tabBarIcon: ({ color }) => <Feather size={26} name="plus-square" color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
      />
      <Tabs.Screen
        name="video"
        options={{
          title: 'Video',
          tabBarIcon: ({ color }) => <Feather size={26} name="play-circle" color={color} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
          },
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <View style={{
              borderWidth: 1,
              borderColor: focused ? '#fff' : 'transparent',
              borderRadius: 15,
              padding: 1
            }}>
              <Image
                source={{ uri: ASSETS.profileImage }}
                style={{ width: 24, height: 24, borderRadius: 12 }}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
