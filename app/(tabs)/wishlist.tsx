import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, FontSizes, Spacing } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

export default function WishlistScreen() {
  const { wishlistItems, removeFromWishlist, moveToCart } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <View style={styles.headerBtn} />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {wishlistItems.length > 0 ? (
          <>
            <Text style={styles.count}>{wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved</Text>
            {wishlistItems.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardImage}>
                  <Image source={item.image} style={styles.image} resizeMode="contain" />
                </View>
                <View style={styles.cardDetails}>
                  <TouchableOpacity style={styles.wishlistIcon} onPress={() => removeFromWishlist(item.id)}>
                    <Ionicons name="heart" size={20} color={Colors.error} />
                  </TouchableOpacity>
                  <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{item.price.toLocaleString('en-IN')}</Text>
                    <View style={styles.stockBadge}>
                      <Text style={styles.stockText}>In Stock</Text>
                    </View>
                  </View>
                  <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.moveToCartBtn} onPress={() => moveToCart(item)}>
                      <Text style={styles.moveToCartText}>Move to Cart</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => removeFromWishlist(item.id)}>
                      <Ionicons name="trash-outline" size={18} color={Colors.textMuted} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={64} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Your wishlist is empty</Text>
            <Text style={styles.emptySubtext}>Save items you love by tapping the heart icon</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/(tabs)')}>
              <Text style={styles.shopBtnText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.white, paddingTop: Spacing.xxl + 10 },
  headerBtn: { padding: Spacing.xs, minWidth: 32 },
  headerTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl * 2 },
  count: { fontSize: FontSizes.sm, color: Colors.textMuted, marginBottom: Spacing.lg },
  card: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12, marginBottom: Spacing.lg, overflow: 'hidden' },
  cardImage: { width: 100, height: 120, backgroundColor: Colors.backgroundLight },
  image: { width: '100%', height: '100%' },
  cardDetails: { flex: 1, padding: Spacing.md, position: 'relative' as const },
  wishlistIcon: { position: 'absolute' as const, top: Spacing.sm, right: Spacing.sm },
  productName: { fontSize: FontSizes.md, fontWeight: '600', color: Colors.text, marginBottom: Spacing.xs, paddingRight: 30 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  price: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  stockBadge: { backgroundColor: Colors.success, paddingVertical: 2, paddingHorizontal: Spacing.sm, borderRadius: 4 },
  stockText: { fontSize: FontSizes.xs, color: Colors.white, fontWeight: '600' },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  moveToCartBtn: { backgroundColor: Colors.primary, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.lg, borderRadius: 8 },
  moveToCartText: { color: Colors.white, fontWeight: '600', fontSize: FontSizes.sm },
  deleteBtn: { backgroundColor: Colors.backgroundLight, padding: Spacing.sm, borderRadius: 8 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: Spacing.xxl * 3 },
  emptyText: { fontSize: FontSizes.lg, fontWeight: '600', color: Colors.text, marginTop: Spacing.lg },
  emptySubtext: { fontSize: FontSizes.md, color: Colors.textMuted, marginTop: Spacing.sm, marginBottom: Spacing.xl, textAlign: 'center' },
  shopBtn: { backgroundColor: Colors.primary, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxl, borderRadius: 10 },
  shopBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
});
