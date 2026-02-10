import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, FontSizes } from '../constants/theme';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';



export default function ProductListScreen() {
  const params = useLocalSearchParams<{ category?: string; search?: string }>();
  const [searchQuery, setSearchQuery] = useState(params?.search || '');
  const { addToCart, addToWishlist, isInWishlist, cartCount } = useCart();
  const categoryParam = params?.category || '';

  const title = searchQuery ? `Products` : (categoryParam || 'All Products');

  // Update search query when params change
  useEffect(() => {
    if (params?.search) {
      setSearchQuery(params.search);
    }
  }, [params?.search]);

  // Filter products by category and search query
  const filteredProducts = products.filter((product) => {
    // Category filter from params (from home screen category icons)
    if (categoryParam && categoryParam !== 'All Products') {
      if (product.category !== categoryParam) {
        return false;
      }
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesSchool = product.school.toLowerCase().includes(query);
      if (!matchesName && !matchesSchool) {
        return false;
      }
    }



    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/(tabs)/cart')}>
          <View>
            <Ionicons name="cart-outline" size={24} color={Colors.text} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search school or uniform..."
          placeholderTextColor={Colors.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {filteredProducts.length > 0 ? (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
          renderItem={({ item }) => (
            <ProductCard
              name={item.name}
              school={item.school}
              price={item.price}
              image={item.image}
              isWishlisted={isInWishlist(item.id)}
              onWishlist={() => addToWishlist({ id: item.id, name: item.name, price: item.price, image: item.image })}
              onAddToCart={() => {
                addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, size: 'M', color: 'Default' });
                alert('Added to cart!');
              }}
              onPress={() => router.push({ pathname: '/product-detail', params: { id: item.id } })}
            />
          )}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={48} color={Colors.textMuted} />
          <Text style={styles.emptyText}>No products found</Text>
        </View>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.white },
  headerBtn: { padding: Spacing.xs },
  headerTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  badge: { position: 'absolute' as const, top: -4, right: -4, backgroundColor: Colors.primary, borderRadius: 10, minWidth: 18, height: 18, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: Colors.white, fontSize: 10, fontWeight: '700' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.backgroundLight, marginHorizontal: Spacing.lg, marginTop: Spacing.md, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderRadius: 10, gap: Spacing.sm },
  searchInput: { flex: 1, fontSize: FontSizes.md, color: Colors.text },
  filters: { marginTop: Spacing.lg, maxHeight: 44 },
  filtersContent: { paddingHorizontal: Spacing.lg, gap: Spacing.sm },
  filterChip: { flexDirection: 'row' as const, alignItems: 'center', paddingVertical: Spacing.sm, paddingHorizontal: Spacing.lg, borderRadius: 20, backgroundColor: Colors.white, marginRight: Spacing.sm, gap: Spacing.xs },
  filterChipActive: { backgroundColor: Colors.primary },
  filterText: { fontSize: FontSizes.sm, color: Colors.text },
  filterTextActive: { color: Colors.white, fontWeight: '600' },
  grid: { padding: Spacing.lg, paddingBottom: Spacing.xxl * 2 },
  gridRow: { justifyContent: 'space-between' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: Spacing.xxl * 2 },
  emptyText: { fontSize: FontSizes.lg, color: Colors.textMuted, marginTop: Spacing.md },
});
