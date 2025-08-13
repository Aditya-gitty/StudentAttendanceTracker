import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function AttendanceScreen() {
  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState<{ name: string; status: string }[]>([]);

  const addStudent = () => {
    if (studentName.trim() !== "") {
      setStudents([...students, { name: studentName, status: "Absent" }]);
      setStudentName("");
    }
  };

  const toggleStatus = (index: number) => {
    const updated = [...students];
    updated[index].status = updated[index].status === "Present" ? "Absent" : "Present";
    setStudents(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 Student Attendance Tracker</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter student name"
        value={studentName}
        onChangeText={setStudentName}
      />
      <Button title="Add Student" onPress={addStudent} />

      <FlatList
        data={students}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => toggleStatus(index)} style={styles.studentItem}>
            <Text style={styles.studentText}>{item.name}</Text>
            <Text style={{ color: item.status === "Present" ? "green" : "red" }}>
              {item.status}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  studentItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  studentText: { fontSize: 16 },
});
