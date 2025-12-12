import { router, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const products = [
  { id: "1", name: "Shoes", price: 2500 },
  { id: "2", name: "Watch", price: 1500 },
  { id: "3", name: "Headphones", price: 3200 },
  { id: "4", name: "Bag", price: 2000 },
  { id: "5", name: "Sunglasses", price: 1200 },
];

export default function Products() {
  const [search, setSearch] = useState("");
  const navigation = useNavigation();

  // Set header title
  useEffect(() => {
    navigation.setOptions({
      headerTitle: "Mini Daraz",
      headerStyle: { backgroundColor: "#0a84ff" },
      headerTintColor: "#fff",
    });
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 10, backgroundColor: "#f2f2f2" }}>
      <TextInput
        placeholder="Search items..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchBar}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push({ pathname: "/product-details", params: item })}
          >
            <View style={styles.productCard}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>Rs {item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  productCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  productName: { fontSize: 18, fontWeight: "bold" },
  productPrice: { fontSize: 16, color: "gray", marginTop: 5 },
});
