// app/index.tsx
import { Link, useRouter } from 'expo-router';
import { FlatList, Image, Text, View, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { useEffect, useState } from 'react';

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=10')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text>Loading all products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={{color: 'red', fontWeight: 'bold'}}>This was added in OTA</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    
      <View style={styles.card}>
        <Link href={`/products/${product.id}`} asChild><Image source={{ uri: product.image }} style={styles.image} /></Link>
        <View style={styles.textContainer}>
          <Link href={`/products/${product.id}`} asChild>
          <Text style={styles.title} numberOfLines={2}>
            {product.title}
          </Text>
          </Link>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.category}>{product.category}</Text>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb', paddingTop: 50 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 12 },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: { width: '100%', height: 160, resizeMode: 'contain' },
  textContainer: { padding: 12 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 18, fontWeight: 'bold', color: '#10b981' },
  category: { fontSize: 12, color: '#6b7280', marginTop: 4 },
});