import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskItem({ task, onDelete }) {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{task}</Text>
      <TouchableOpacity onPress={onDelete} style={styles.button}>
        <Text style={styles.buttonText}>X</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#eee",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
  },
  text: { fontSize: 16 },
  button: {
    backgroundColor: "red",
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  buttonText: { color: "white", fontWeight: "bold" },
});
