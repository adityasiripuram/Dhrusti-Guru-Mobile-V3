import React, { useEffect, useState } from "react";
import { Alert } from "react-native";
import { AppShell } from "../components/AppShell";
import { TeacherPicker } from "../components/TeacherPicker";
import { Card, SectionHeader } from "../components/Ui";
import { Teacher, teachers as fallbackTeachers } from "../data/teachers";
import { apiService } from "../services/api";

export default function CheckOutScreen() {
  const [teacherList, setTeacherList] = useState<Teacher[]>(
    fallbackTeachers.map((teacher) => ({ ...teacher, checkedIn: false })),
  );

  useEffect(() => {
    apiService
      .getTeachers()
      .then(setTeacherList)
      .catch(() => setTeacherList([]));
  }, []);

  const handleCheckOut = async (teacher: Teacher) => {
    try {
      await apiService.checkOut(teacher.id);
    } catch (error) {
      Alert.alert(
        "Check-out failed",
        error instanceof Error ? error.message : "Unable to check out teacher.",
      );
      return;
    }

    setTeacherList((current) =>
      current.filter((item) => item.id !== teacher.id),
    );
    Alert.alert("Checked out", `${teacher.name} has been checked out.`);
  };

  return (
    <AppShell title="Teacher Check-Out">
      <Card>
        <SectionHeader
          icon="maximize"
          tone="orange"
          title="Select Teacher for Check-Out"
          subtitle={`${teacherList.length} teachers available for check-out`}
        />
        <TeacherPicker
          teachers={teacherList}
          emptyText="No teachers found"
          onSelect={handleCheckOut}
        />
      </Card>
    </AppShell>
  );
}
