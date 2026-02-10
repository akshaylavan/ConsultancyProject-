import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CategoryCard from '../../components/CategoryCard';
import ProductCard from '../../components/ProductCard';
import { Colors, FontSizes, Spacing } from '../../constants/theme';
import { categories, products } from '../../data/products';
import { useCart } from '../../context/CartContext';

export default function HomeScreen() {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart, addToWishlist, isInWishlist } = useCart();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push({ pathname: '/product-list', params: { search: searchQuery.trim() } });
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoBox}>
            <Ionicons name="school" size={24} color={Colors.white} />
          </View>
          <Text style={styles.headerTitle}>Prashanthi Uniforms</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => setShowSearch(!showSearch)}>
            <Ionicons name={showSearch ? "close" : "search"} size={24} color={Colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/(tabs)/cart')}>
            <Ionicons name="bag-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {showSearch && (
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search products, schools..."
              placeholderTextColor={Colors.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              autoFocus
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>Search</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Spacing.xl }}>
        <View style={styles.heroBanner}>
          <View style={styles.heroOverlay} />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Quality Uniforms for Every School</Text>
            <Text style={styles.heroSubtitle}>Premium fabrics, perfect fit, durable design.</Text>
            <TouchableOpacity style={styles.heroBtn} onPress={() => router.push({ pathname: '/product-list', params: { category: 'School Uniforms' } })}>
              <Text style={styles.heroBtnText}>Shop New Season</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.brandingCard}>
          <View style={styles.brandingLeft}>
            <View style={styles.brandingIcon}>
              <Ionicons name="checkmark-circle" size={28} color={Colors.white} />
            </View>
            <View>
              <Text style={styles.brandingTitle}>Custom Branding</Text>
              <Text style={styles.brandingSubtitle}>School logo embroidery services</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.inquireBtn}
            onPress={() => alert('For custom branding inquiries, please contact us at:\nEmail: branding@prashanthi.com\nPhone: +91 98765 43210')}
          >
            <Text style={styles.inquireBtnText}>Inquire</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categorySection}>
          <View style={styles.categoryHeader}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <TouchableOpacity onPress={() => router.push('/product-list')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                name={cat.name}
                icon={cat.icon}
                onPress={() => router.push({ pathname: '/product-list', params: { category: cat.name } })}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Picks for You</Text>
          </View>
          <View style={styles.productGrid}>
            {products.slice(0, 4).map((item) => (
              <View key={item.id} style={styles.productGridItem}>
                <ProductCard
                  name={item.name}
                  school={item.school}
                  price={item.price}
                  image={item.image}
                  isWishlisted={isInWishlist(item.id)}
                  onPress={() => router.push({ pathname: '/product-detail', params: { id: item.id } })}
                  onAddToCart={() => {
                    addToCart({ id: item.id, name: item.name, price: item.price, image: item.image, size: 'M', color: 'Default' });
                    alert('Added to cart!');
                  }}
                  onWishlist={() => addToWishlist({ id: item.id, name: item.name, price: item.price, image: item.image })}
                />
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.white, paddingTop: Spacing.xxl },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoBox: { width: 40, height: 40, borderRadius: 8, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  headerRight: { flexDirection: 'row', gap: Spacing.md },
  iconBtn: { padding: Spacing.xs },
  heroBanner: { height: 220, marginHorizontal: Spacing.lg, marginTop: Spacing.lg, borderRadius: 12, backgroundColor: '#2F8D8B', overflow: 'hidden', position: 'relative' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  heroContent: { flex: 1, justifyContent: 'center', padding: Spacing.xl },
  heroTitle: { fontSize: FontSizes.xl, fontWeight: '700', color: Colors.white, marginBottom: Spacing.sm },
  heroSubtitle: { fontSize: FontSizes.md, color: Colors.white, marginBottom: Spacing.lg, opacity: 0.95 },
  heroBtn: { alignSelf: 'flex-start', backgroundColor: Colors.primary, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl, borderRadius: 8 },
  heroBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
  brandingCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.white, marginHorizontal: Spacing.lg, marginTop: Spacing.xl, padding: Spacing.xl, borderRadius: 12 },
  brandingLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  brandingIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  brandingTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  brandingSubtitle: { fontSize: FontSizes.sm, color: Colors.textMuted, marginTop: 2 },
  inquireBtn: { backgroundColor: Colors.primary, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl, borderRadius: 8 },
  inquireBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
  categorySection: { marginTop: Spacing.xl, marginBottom: Spacing.lg },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  sectionTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  viewAll: { fontSize: FontSizes.md, color: Colors.primary, fontWeight: '600' },
  categoryRow: { paddingHorizontal: Spacing.lg, gap: Spacing.lg },
  section: { marginTop: Spacing.lg },
  sectionHeader: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  productList: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg },
  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: Colors.white, gap: Spacing.md },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.backgroundLight, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, borderRadius: 10, gap: Spacing.sm },
  searchInput: { flex: 1, fontSize: FontSizes.md, color: Colors.text },
  searchBtn: { backgroundColor: Colors.primary, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, borderRadius: 8 },
  searchBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.lg, gap: Spacing.md },
  productGridItem: { width: '48%' },
});
