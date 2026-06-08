import { Text, TextInput } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function Dashboard() {
  return (
    <ThemedView>
      <ThemedText>Welcome to the Dashboard</ThemedText>
    </ThemedView>
  );
}
