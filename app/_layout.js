import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "Mini Daraz",   // top-left title
        headerStyle: { backgroundColor: "#0a84ff" }, // optional color
        headerTintColor: "#fff", // title text color
      }}
    />
  );
}
