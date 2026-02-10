import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, FontSizes, Spacing } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

const TAX_RATE = 0.05;

export default function CartScreen() {
  const { cartItems, updateQuantity, cartTotal, clearCart } = useCart();

  const subtotal = cartTotal;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (Platform.OS === 'web') {
      alert(`Order placed successfully!\nTotal Amount: ₹${total.toLocaleString('en-IN')}\nThank you for shopping with Prashanthi Uniforms.`);
    } else {
      Alert.alert(
        'Order Successful',
        `Your order has been placed successfully!\nTotal Amount: ₹${total.toLocaleString('en-IN')}\nThank you for shopping with Prashanthi Uniforms.`,
        [{ text: 'OK', onPress: clearCart }]
      );
    }
    if (Platform.OS === 'web') clearCart();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/(tabs)')}>
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cart ({cartItems.length})</Text>
        <View style={styles.headerBtn} />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <View key={`${item.id}-${item.size}`} style={styles.card}>
              <View style={styles.cardImage}>
                <Image source={item.image} style={styles.image} resizeMode="contain" />
              </View>
              <View style={styles.cardDetails}>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.attributes}>Size: {item.size} • {item.color || 'Default'}</Text>
                <Text style={styles.price}>₹{item.price.toLocaleString('en-IN')}</Text>
                <View style={styles.quantityRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, -1)}>
                    <Ionicons name="remove" size={18} color={Colors.white} />
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, 1)}>
                    <Ionicons name="add" size={18} color={Colors.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyCart}>
            <Ionicons name="cart-outline" size={64} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Your cart is empty</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/(tabs)')}>
              <Text style={styles.shopBtnText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        )}

        {cartItems.length > 0 && (
          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>₹{subtotal.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax (GST 5%)</Text>
              <Text style={styles.summaryValue}>₹{tax.toLocaleString('en-IN')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.deliveryFree}>FREE</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>₹{total.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        )}
      </ScrollView>
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
            <Ionicons name="arrow-forward" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg, backgroundColor: Colors.white, paddingTop: Spacing.xxl + 10 },
  headerBtn: { padding: Spacing.xs, minWidth: 32 },
  headerTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl * 3 },
  card: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12, marginBottom: Spacing.lg, overflow: 'hidden' },
  cardImage: { width: 100, height: 120, backgroundColor: Colors.backgroundLight },
  image: { width: '100%', height: '100%' },
  cardDetails: { flex: 1, padding: Spacing.md },
  productName: { fontSize: FontSizes.md, fontWeight: '600', color: Colors.text, marginBottom: Spacing.xs },
  attributes: { fontSize: FontSizes.sm, color: Colors.textMuted, marginBottom: Spacing.sm },
  price: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text, marginBottom: Spacing.sm },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  qtyBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  qtyValue: { fontSize: FontSizes.lg, fontWeight: '600', color: Colors.text, minWidth: 30, textAlign: 'center' },
  emptyCart: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: Spacing.xxl * 3 },
  emptyText: { fontSize: FontSizes.lg, color: Colors.textMuted, marginTop: Spacing.lg, marginBottom: Spacing.xl },
  shopBtn: { backgroundColor: Colors.primary, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xxl, borderRadius: 10 },
  shopBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.md },
  summary: { backgroundColor: Colors.white, borderRadius: 12, padding: Spacing.xl, marginTop: Spacing.lg },
  summaryTitle: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text, marginBottom: Spacing.lg },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md },
  summaryLabel: { fontSize: FontSizes.md, color: Colors.textMuted },
  summaryValue: { fontSize: FontSizes.md, color: Colors.text, fontWeight: '600' },
  deliveryFree: { fontSize: FontSizes.md, color: Colors.success, fontWeight: '700' },
  totalRow: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: Spacing.lg, marginTop: Spacing.md },
  totalLabel: { fontSize: FontSizes.lg, fontWeight: '700', color: Colors.text },
  totalValue: { fontSize: FontSizes.xl, fontWeight: '700', color: Colors.primary },
  footer: { padding: Spacing.lg, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary, paddingVertical: Spacing.lg, borderRadius: 12, gap: Spacing.sm },
  checkoutBtnText: { color: Colors.white, fontWeight: '700', fontSize: FontSizes.lg },
});
