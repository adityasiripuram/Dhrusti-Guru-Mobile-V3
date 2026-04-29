import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Teacher } from "../data/teachers";
import { colors, IconBadge } from "./Ui";

export function TeacherPicker({
  teachers,
  emptyText,
  onSelect,
}: {
  teachers: Teacher[];
  emptyText: string;
  onSelect: (teacher: Teacher) => void;
}) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return teachers;
    return teachers.filter((teacher) => {
      return [
        teacher.name,
        teacher.employeeId,
        teacher.department,
        teacher.designation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [search, teachers]);

  return (
    <View style={styles.wrap}>
      <View style={styles.search}>
        <Feather name="search" size={24} color={colors.muted} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name, ID, or department"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{emptyText}</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {filtered.map((teacher) => (
            <TouchableOpacity
              key={teacher.id}
              style={styles.row}
              onPress={() => onSelect(teacher)}
            >
              <IconBadge name="user" tone="purple" />
              <View style={styles.teacherText}>
                <Text style={styles.teacherName}>{teacher.name}</Text>
                <Text style={styles.teacherMeta}>
                  {teacher.department} · {teacher.employeeId}
                </Text>
              </View>
              <Text style={styles.status}>{teacher.status}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 28,
  },
  search: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 18,
    backgroundColor: "#fff",
  },
  searchInput: {
    flex: 1,
    fontSize: 24,
    color: colors.text,
    outlineStyle: "none" as never,
  },
  list: {
    gap: 8,
  },
  row: {
    minHeight: 98,
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  teacherText: {
    flex: 1,
  },
  teacherName: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },
  teacherMeta: {
    color: colors.muted,
    fontSize: 18,
    marginTop: 4,
  },
  status: {
    color: "#0b8f3f",
    backgroundColor: "#dcfce7",
    borderRadius: 8,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 18,
    fontWeight: "700",
  },
  empty: {
    minHeight: 130,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: colors.muted,
    fontSize: 20,
  },
});
