import { useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { StyleSheet, View, Text, Pressable, Platform } from 'react-native'
import Constants from 'expo-constants'
import Header from './components/Header'
import SearchScreen from './screens/SearchScreen'
import WishlistScreen from './screens/WishlistScreen'
import { useWishlist } from './hooks/useWishlistScreen'

export default function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'wishlist'>('search')
  const { wishlist, wishlistDealIds, loading, addToWishlist, removeFromWishlist } = useWishlist()


  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Header />

      <View style={styles.tabBar}>
        <Pressable
          style={[styles.tab, activeTab === 'search' && styles.activeTab]}
          onPress={() => setActiveTab('search')}
        >
          <Text style={[styles.tabText, activeTab === 'search' && styles.activeTabText]}>
            Search
          </Text>
        </Pressable>

        <Pressable
          style={[styles.tab, activeTab === 'wishlist' && styles.activeTab]}
          onPress={() => setActiveTab('wishlist')}
        >
          <Text style={[styles.tabText, activeTab === 'wishlist' && styles.activeTabText]}>
            Wishlist ({wishlist.length})
          </Text>
        </Pressable>
      </View>

      {activeTab === 'search' ? (
        <SearchScreen
          onAddToWishlist={addToWishlist}
          wishlistDealIds={wishlistDealIds}
        />
      ) : (
        <WishlistScreen
          wishlist={wishlist}
          loading={loading}
          onRemove={removeFromWishlist}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    backgroundColor: '#f8f8f8',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1976d2',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#1976d2',
  },
})