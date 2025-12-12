import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Welcome to Mini Daraz</Text>

      <Link href="/login">
        <Button title="Login" />
      </Link>

      <Link href="/signup">
        <Button title="Signup" />
      </Link>

      <Link href="/products">
        <Button title="View Products" />
      </Link>
    </View>
  );
}
