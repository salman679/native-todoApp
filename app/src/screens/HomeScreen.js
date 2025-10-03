import { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet } from "react-native";
import TaskItem from "../components/TaskItem";
import { saveTasks, loadTasks } from "../utils/storage";

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    (async () => {
      const savedTasks = await loadTasks();
      setTasks(savedTasks);
    })();
  }, []);

  const addTask = async () => {
    if (task.trim().length === 0) return;
    const newTasks = [...tasks, task];
    setTasks(newTasks);
    await saveTasks(newTasks);
    setTask("");
  };

  const deleteTask = async (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
    await saveTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter task"
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />
      <Button title="Add Task" onPress={addTask} />
      <FlatList
        data={tasks}
        renderItem={({ item, index }) => (
          <TaskItem task={item} onDelete={() => deleteTask(index)} />
        )}
        keyExtractor={(_, i) => i.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, marginTop: 50 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
});
