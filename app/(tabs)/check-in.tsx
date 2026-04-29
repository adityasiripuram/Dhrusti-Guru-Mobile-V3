import React, { useEffect, useState } from "react";
import { Alert } from "react-native";
import { AppShell } from "../components/AppShell";
import { TeacherPicker } from "../components/TeacherPicker";
import { Card, SectionHeader } from "../components/Ui";
import { Teacher, teachers as fallbackTeachers } from "../data/teachers";
import { apiService } from "../services/api";

export default function CheckInScreen() {
  const [teacherList, setTeacherList] = useState<Teacher[]>(fallbackTeachers);

  useEffect(() => {
    apiService
      .getTeachers()
      .then(setTeacherList)
      .catch(() => setTeacherList(fallbackTeachers));
  }, []);

  const available = teacherList.filter((teacher) => !teacher.checkedIn);

  const handleCheckIn = async (teacher: Teacher) => {
    try {
      await apiService.checkIn(teacher.id);
    } catch (error) {
      Alert.alert(
        "Check-in failed",
        error instanceof Error ? error.message : "Unable to check in teacher.",
      );
      return;
    }

    setTeacherList((current) =>
      current.map((item) =>
        item.id === teacher.id ? { ...item, checkedIn: true } : item,
      ),
    );
    Alert.alert("Checked in", `${teacher.name} has been checked in.`);
  };

  return (
    <AppShell title="Teacher Check-In">
      <Card>
        <SectionHeader
          icon="maximize"
          tone="green"
          title="Select Teacher"
          subtitle={`${available.length} teachers available for check-in`}
        />
        <TeacherPicker
          teachers={available}
          emptyText="No teachers available"
          onSelect={handleCheckIn}
        />
      </Card>
    </AppShell>
  );
}
