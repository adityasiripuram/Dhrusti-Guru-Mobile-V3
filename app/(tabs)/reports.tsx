import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppShell } from "../components/AppShell";
import {
  Card,
  Field,
  PrimaryButton,
  SelectLike,
  StatCard,
  colors,
} from "../components/Ui";
import { departments } from "../data/teachers";
import { apiService, AttendanceReport } from "../services/api";

const fallbackReport: AttendanceReport = {
  totalPresent: 0,
  avgWorkingHours: 0,
  onTimeArrivals: 0,
  weekly: [0, 0, 0, 0, 0, 0, 0],
};

export default function ReportsScreen() {
  const [from, setFrom] = useState("10-03-2026");
  const [to, setTo] = useState("17-03-2026");
  const [department, setDepartment] = useState("All Departments");
  const [view, setView] = useState<"table" | "chart">("table");
  const [report, setReport] = useState(fallbackReport);

  useEffect(() => {
    apiService
      .getAttendanceReport({ from, to, department })
      .then(setReport)
      .catch(() => setReport(fallbackReport));
  }, [from, to, department]);

  return (
    <AppShell title="Attendance Reports">
      <Card>
        <View style={styles.filterGrid}>
          <Field label="From" value={from} onChangeText={setFrom} rightIcon="calendar" />
          <Field label="To" value={to} onChangeText={setTo} rightIcon="calendar" />
          <SelectLike
            label="Department"
            value={department}
            onPress={() => {
              const options = ["All Departments", ...departments];
              const index = options.indexOf(department);
              setDepartment(options[(index + 1) % options.length]);
            }}
          />
          <View style={styles.exportWrap}>
            <PrimaryButton
              label="Export CSV"
              icon="download"
              onPress={() => Alert.alert("Export CSV", "CSV export is ready to connect to the backend.")}
            />
          </View>
        </View>
      </Card>

      <StatCard
        icon="user-check"
        tone="purple"
        value={report.totalPresent}
        label="Total Present"
      />
      <StatCard
        icon="clock"
        tone="green"
        value={`${report.avgWorkingHours}h`}
        label="Avg Working Hours"
      />
      <StatCard
        icon="users"
        tone="orange"
        value={report.onTimeArrivals}
        label="On Time Arrivals"
      />

      <View style={styles.segment}>
        <TouchableOpacity
          onPress={() => setView("table")}
          style={[styles.segmentButton, view === "table" && styles.segmentActive]}
        >
          <Text style={styles.segmentText}>Table View</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setView("chart")}
          style={[styles.segmentButton, view === "chart" && styles.segmentActive]}
        >
          <Text style={styles.segmentText}>Chart View</Text>
        </TouchableOpacity>
      </View>

      {view === "chart" ? (
        <Card>
          <Text style={styles.chartTitle}>Weekly Attendance Overview</Text>
          <View style={styles.chart}>
            {[4, 3, 2, 1].map((tick) => (
              <View key={tick} style={styles.gridLine}>
                <Text style={styles.tick}>{tick}</Text>
                <View style={styles.rule} />
              </View>
            ))}
            <View style={styles.bars}>
              {report.weekly.map((value, index) => (
                <View key={index} style={styles.barSlot}>
                  <View
                    style={[
                      styles.bar,
                      { height: `${Math.max(8, value * 22)}%` },
                    ]}
                  />
                </View>
              ))}
            </View>
          </View>
        </Card>
      ) : (
        <Card>
          <View style={styles.emptyTable}>
            <Feather name="file-text" size={48} color="#c3c8d1" />
            <Text style={styles.emptyText}>No report rows for this period</Text>
          </View>
        </Card>
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  filterGrid: {
    gap: 24,
  },
  exportWrap: {
    alignSelf: "flex-start",
  },
  segment: {
    alignSelf: "flex-start",
    flexDirection: "row",
    backgroundColor: "#eceef4",
    borderRadius: 8,
    padding: 4,
  },
  segmentButton: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 8,
  },
  segmentActive: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  segmentText: {
    fontSize: 22,
    color: colors.text,
    fontWeight: "700",
  },
  chartTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
  },
  chart: {
    height: 310,
    marginTop: 20,
    paddingLeft: 44,
    position: "relative",
  },
  gridLine: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  tick: {
    width: 34,
    color: colors.muted,
    fontSize: 18,
  },
  rule: {
    flex: 1,
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: "#dfe4ec",
  },
  bars: {
    position: "absolute",
    left: 88,
    right: 24,
    bottom: 0,
    top: 0,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
  },
  barSlot: {
    flex: 1,
    height: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  bar: {
    width: 20,
    minHeight: 8,
    borderRadius: 8,
    backgroundColor: colors.purple,
  },
  emptyTable: {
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
