import { ASSETS } from '@/constants/assets';
import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const PHOTOS = [
  {
    id: '1',
    uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPLQ5vPT9_aPrSzSvY_lj_bhAv-JecZf-tyw&s',
  },
];

export default function ProfileScreen() {
  const router = useRouter();
  const [following, setFollowing] = useState(false);

  const toggleFollow = () => {
    setFollowing(!following);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <Text style={styles.username}>mynameisfabricio</Text>
          <Feather name="chevron-down" size={16} color="#fff" style={styles.chevron} />

        </View>
        <View style={styles.headerRight}>
          <FontAwesome5 name="at" size={22} color="#fff" style={styles.iconSpacing} />
          <Feather name="plus-square" size={24} color="#fff" style={styles.iconSpacing} />
          <Feather name="menu" size={24} color="#fff" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.topRow}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarBorder}>
                <Image
                  source={{ uri: ASSETS.profileImage }}
                  style={styles.avatar}
                />
              </View>
              <View style={styles.badgeContainer}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>+</Text>
                </View>
              </View>
            </View>

            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>1</Text>
                <Text style={styles.statLabel}>posts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{following ? 8 : 7}</Text>
                <Text style={styles.statLabel}>seguidores</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>16</Text>
                <Text style={styles.statLabel}>seguindo</Text>
              </View>
            </View>
          </View>

          <View style={styles.bioContainer}>
            <Text style={styles.fullname}>Fabricio</Text>
            <View style={styles.bioTag}>
              <Text style={styles.bioTagText}>@mynameisfabricio</Text>
            </View>
            <Text style={styles.bioText}>👨🏽‍💻 Desenvolvedor Full Stack</Text>
            <Text style={styles.bioText}>⚖️ Estudante de Direito Trabalhista</Text>
            <Text style={styles.bioText}>🚀 Fundador de projetos</Text>
            <Text style={styles.bioText}>🔗 Link na bio para o portfólio</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>fabr.iicio.com.br</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionsContainer}>

            <TouchableOpacity style={styles.actionButtonGray}>
              <Text style={styles.actionButtonTextGray}>Editar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButtonGray}>
              <Text style={styles.actionButtonTextGray}>Compartilhar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButtonIcon}>
              <Feather name="user-plus" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tabsContainer}>
          <View style={styles.activeTab}>
            <MaterialCommunityIcons name="grid" size={24} color="white" />
          </View>
          <View style={styles.inactiveTab}>
            <MaterialCommunityIcons name="movie-play-outline" size={24} color="gray" />
          </View>
          <View style={styles.inactiveTab}>
            <MaterialCommunityIcons name="account-box-outline" size={24} color="gray" />
          </View>
        </View>

        <View style={styles.gridContainer}>
          {PHOTOS.map((item) => (
            <TouchableOpacity key={item.id} activeOpacity={0.8} style={styles.gridItem} onPress={() => router.push({ pathname: '/post-details', params: { uri: item.uri } })}>
              <Image source={{ uri: item.uri }} style={styles.gridImage} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  chevron: {
    marginLeft: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginRight: 20,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatarBorder: {
    padding: 2,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#333',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 2,
  },
  badge: {
    backgroundColor: '#0095f6',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#000',
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: -2,
  },
  statsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    color: '#fff',
    fontSize: 14,
  },
  bioContainer: {
    marginBottom: 16,
  },
  fullname: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  bioTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#262626',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  bioTagText: {
    color: '#fff',
    fontSize: 11,
  },
  bioText: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 1,
  },
  linkText: {
    color: '#E0F1FF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  actionButton: {
    flex: 1,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  followButton: {
    backgroundColor: '#0095f6',
  },
  followingButton: {
    backgroundColor: '#262626',
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  followButtonText: {
    color: '#fff',
  },
  followingButtonText: {
    color: '#fff',
  },
  actionButtonGray: {
    flex: 1,
    height: 32,
    backgroundColor: '#262626',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  actionButtonTextGray: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  actionButtonIcon: {
    width: 34,
    height: 32,
    backgroundColor: '#262626',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#262626',
    height: 44,
  },
  activeTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
  },
  inactiveTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: width / 3,
    height: width / 3,
    borderWidth: 0.5,
    borderColor: '#000',
  },
  gridImage: {
    flex: 1,
    width: undefined,
    height: undefined,
  },
});
