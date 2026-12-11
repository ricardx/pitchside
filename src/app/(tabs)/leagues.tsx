import { View, StyleSheet, Text } from "react-native";
import { leagues } from "@/data/fakeData";

export default function Leagues() {
  return (
    <View style={styles.container}>
      {leagues.map((league) => (
        <Text key={league.id}>{league.name}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
