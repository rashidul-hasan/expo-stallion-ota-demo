// app/product/[id]/index.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, Text, View, StyleSheet, Button, Alert } from 'react-native';
import { useEffect, useState } from 'react';

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        Alert.alert('Error', 'Product not found');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.rating}>
          <Text>⭐ {product.rating.rate} ({product.rating.count} reviews)</Text>
        </View>

        <Text style={styles.price}>${product.price.toFixed(2)}</Text>

        <Text style={styles.description}>{product.description}</Text>

        <Button
          title="🛒 Add to Cart"
          color="#6366f1"
          onPress={() => Alert.alert('Added!', `${product.title} added to cart.`)}
        />
        <Text style={styles.description}>Also added in OTA</Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    backgroundColor: '#f3f4f6',
  },
  content: { padding: 20 },
  category: { color: '#6366f1', fontWeight: '600', marginBottom: 8 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  rating: { marginBottom: 8 },
  price: { fontSize: 28, fontWeight: 'bold', color: '#10b981', marginBottom: 16 },
  description: { fontSize: 16, lineHeight: 24, color: '#4b5563', marginBottom: 24 },
});