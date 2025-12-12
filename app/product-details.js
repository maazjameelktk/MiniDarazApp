import { useLocalSearchParams } from "expo-router";
import { Image, Text, View } from "react-native";

export default function ProductDetails() {
  const { name, price, image } = useLocalSearchParams();

  return (
    <View style={{ padding: 20 }}>
      <Image
        source={{ uri: image }}
        style={{ width: "100%", height: 300, borderRadius: 10 }}
      />
      <Text style={{ fontSize: 28, marginTop: 15 }}>{name}</Text>
      <Text style={{ fontSize: 20, marginTop: 5, color: "gray" }}>Rs {price}</Text>
    </View>
  );
}
