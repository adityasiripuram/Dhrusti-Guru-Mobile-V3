import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppShell } from "../components/AppShell";
import { Card, IconBadge, StatCard, colors } from "../components/Ui";
import { teachers } from "../data/teachers";
import { apiService, DashboardSummary } from "../services/api";

const fallbackSummary: DashboardSummary = {
  totalTeachers: teachers.length - 1,
  checkedIn: 0,
  checkedOut: 0,
  avgHours: 0,
};

const quickActions = [
  {
    title: "Check-In",
    subtitle: "Scan teacher face for check-in",
    href: "/(tabs)/check-in",
    icon: "user-check" as const,
    tone: "green" as const,
  },
  {
    title: "Check-Out",
    subtitle: "Record teacher departure",
    href: "/(tabs)/check-out",
    icon: "user-minus" as const,
    tone: "orange" as const,
  },
  {
    title: "Register Teacher",
    subtitle: "Add new teacher to the system",
    href: "/(tabs)/register-teacher",
    icon: "user-plus" as const,
    tone: "purple" as const,
  },
  {
    title: "View Reports",
    subtitle: "Attendance analytics & export",
    href: "/(tabs)/reports",
    icon: "file-text" as const,
    tone: "red" as const,
  },
];

export default function DashboardScreen() {
  const [summary, setSummary] = useState(fallbackSummary);
  const router = useRouter();

  useEffect(() => {
    apiService
      .getDashboardSummary()
      .then(setSummary)
      .catch(() => setSummary(fallbackSummary));
  }, []);

  return (
    <AppShell title="Reception Dashboard">
      <StatCard
        icon="users"
        tone="purple"
        value={summary.totalTeachers}
        label="Total Teachers"
      />
      <StatCard
        icon="user-check"
        tone="green"
        value={summary.checkedIn}
        label="Checked In"
      />
      <StatCard
        icon="user-minus"
        tone="orange"
        value={summary.checkedOut}
        label="Checked Out"
      />
      <StatCard
        icon="clock"
        tone="red"
        value={`${summary.avgHours}h`}
        label="Avg Hours"
      />

      <Text style={styles.heading}>Quick Actions</Text>
      <View style={styles.actions}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.href}
            onPress={() => router.push(action.href as never)}
            style={styles.action}
          >
            <IconBadge name={action.icon} tone={action.tone} />
            <View style={styles.actionText}>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
            </View>
            <Feather name="chevron-right" size={30} color="#6b7280" />
          </TouchableOpacity>
        ))}
      </View>

      <Card>
        <View style={styles.activityHeader}>
          <Text style={styles.cardTitle}>Today&apos;s Activity</Text>
          <Text style={styles.pill}>Mar 17, 2026</Text>
        </View>
        <View style={styles.emptyActivity}>
          <Feather name="clock" size={54} color="#c3c8d1" />
          <Text style={styles.emptyText}>No attendance activity yet</Text>
        </View>
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
    marginTop: 10,
  },
  actions: {
    gap: 0,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  action: {
    minHeight: 110,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionText: {
    flex: 1,
  },
  actionTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
  },
  actionSubtitle: {
    color: colors.muted,
    fontSize: 19,
    marginTop: 4,
  },
  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
  },
  pill: {
    color: colors.muted,
    backgroundColor: "#eef0f5",
    borderRadius: 8,
    overflow: "hidden",
    paddingHorizontal: 18,
    paddingVertical: 8,
    fontSize: 18,
  },
  emptyActivity: {
    minHeight: 150,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 18,
  },
});
