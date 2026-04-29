import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { AppShell } from "../components/AppShell";
import { IconBadge, PrimaryButton, colors } from "../components/Ui";
import { Teacher, teachers as fallbackTeachers } from "../data/teachers";
import { apiService } from "../services/api";

export default function ManageTeachersScreen() {
  const [teacherList, setTeacherList] = useState<Teacher[]>(fallbackTeachers);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    apiService
      .getTeachers()
      .then(setTeacherList)
      .catch(() => setTeacherList(fallbackTeachers));
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return teacherList;
    return teacherList.filter((teacher) =>
      [
        teacher.name,
        teacher.email,
        teacher.employeeId,
        teacher.department,
        teacher.designation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [search, teacherList]);

  return (
    <AppShell
      title="Manage Teachers"
      subtitle={`${teacherList.length} teachers registered`}
    >
      <View style={styles.panel}>
        <View style={styles.toolbar}>
          <View style={styles.search}>
            <Feather name="search" size={24} color={colors.muted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search teachers..."
              placeholderTextColor={colors.muted}
              style={styles.searchInput}
            />
          </View>
          <PrimaryButton
            label="Add Teacher"
            icon="plus"
            onPress={() => router.push("/(tabs)/register-teacher" as never)}
          />
        </View>

        <ScrollView horizontal>
          <View style={styles.table}>
            <View style={[styles.row, styles.headerRow]}>
              <Text style={[styles.headerCell, styles.teacherCell]}>Teacher</Text>
              <Text style={styles.headerCell}>Employee ID</Text>
              <Text style={styles.headerCell}>Department</Text>
              <Text style={styles.headerCell}>Designation</Text>
              <Text style={styles.headerCell}>Status</Text>
              <Text style={styles.headerCell}>Joined</Text>
              <Text style={styles.menuCell} />
            </View>

            {filtered.map((teacher) => (
              <View key={teacher.id} style={styles.row}>
                <View style={styles.teacherCell}>
                  <IconBadge name="user" tone="purple" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{teacher.name}</Text>
                    <Text style={styles.email}>{teacher.email}</Text>
                  </View>
                </View>
                <Text style={styles.cell}>{teacher.employeeId}</Text>
                <Text style={styles.cell}>{teacher.department}</Text>
                <Text style={styles.cell}>{teacher.designation}</Text>
                <View style={styles.cell}>
                  <Text style={styles.status}>{teacher.status}</Text>
                </View>
                <Text style={styles.cell}>{teacher.joined}</Text>
                <TouchableOpacity style={styles.menuCell}>
                  <Feather name="more-vertical" size={24} color="#111827" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  toolbar: {
    padding: 34,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  search: {
    minWidth: 280,
    flex: 1,
    maxWidth: 680,
    minHeight: 56,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 24,
    color: colors.text,
    outlineStyle: "none" as never,
  },
  table: {
    minWidth: 1060,
  },
  row: {
    minHeight: 84,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerRow: {
    minHeight: 64,
    backgroundColor: "#f4f5f8",
  },
  headerCell: {
    width: 155,
    paddingHorizontal: 14,
    color: colors.muted,
    fontSize: 20,
    fontWeight: "800",
  },
  teacherCell: {
    width: 345,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  cell: {
    width: 155,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 20,
  },
  name: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
  },
  email: {
    color: colors.muted,
    fontSize: 18,
  },
  status: {
    alignSelf: "flex-start",
    color: "#0b8f3f",
    backgroundColor: "#dcfce7",
    borderRadius: 8,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingVertical: 6,
    fontSize: 16,
    fontWeight: "800",
  },
  menuCell: {
    width: 60,
    alignItems: "center",
    justifyContent: "center",
  },
});
