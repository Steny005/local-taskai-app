import AsyncStorage from "@react-native-async-storage/async-storage";

const TASKS_KEY = "taskai:tasks";

export async function saveTasks(tasks) {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks:", err);
  }
}

export async function loadTasks() {
  try {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to load tasks:", err);
    return [];
  }
}

export async function clearTasks() {
  try {
    await AsyncStorage.removeItem(TASKS_KEY);
  } catch (err) {
    console.error("Failed to clear tasks:", err);
  }
}