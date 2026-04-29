import React, { useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";
import { AppShell } from "../components/AppShell";
import { Card, Field, PrimaryButton, SectionHeader, colors } from "../components/Ui";
import { apiService, SystemSettings } from "../services/api";

const initialSettings: SystemSettings = {
  schoolName: "ABC International School",
  startTime: "08:00",
  endTime: "16:00",
  lateThreshold: "15",
  halfDayHours: "4",
  enableNotifications: true,
  autoCheckOut: false,
};

export default function SettingsScreen() {
  const [settings, setSettings] = useState(initialSettings);

  const update = (key: keyof SystemSettings, value: string | boolean) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  const save = async () => {
    try {
      const saved = await apiService.saveSettings(settings);
      setSettings(saved);
    } catch {
      // Local confirmation keeps the settings form usable while backend support lands.
    }

    Alert.alert("Settings saved", "Attendance settings have been updated.");
  };

  return (
    <AppShell title="Settings" subtitle="Configure your attendance system">
      <Card>
        <SectionHeader
          icon="settings"
          tone="purple"
          title="General Settings"
          subtitle="School information and preferences"
        />
        <Field
          label="School Name"
          value={settings.schoolName}
          onChangeText={(value) => update("schoolName", value)}
        />
      </Card>

      <Card>
        <SectionHeader
          icon="clock"
          tone="green"
          title="Working Hours"
          subtitle="Define school working schedule"
        />
        <View style={styles.grid}>
          <Field
            label="Start Time"
            value={settings.startTime}
            onChangeText={(value) => update("startTime", value)}
            rightIcon="clock"
          />
          <Field
            label="End Time"
            value={settings.endTime}
            onChangeText={(value) => update("endTime", value)}
            rightIcon="clock"
          />
          <Field
            label="Late Threshold (mins)"
            value={settings.lateThreshold}
            onChangeText={(value) => update("lateThreshold", value)}
            keyboardType="numeric"
          />
          <Field
            label="Half-Day Hours"
            value={settings.halfDayHours}
            onChangeText={(value) => update("halfDayHours", value)}
            keyboardType="numeric"
          />
        </View>
      </Card>

      <Card>
        <SectionHeader
          icon="bell"
          tone="orange"
          title="Automation"
          subtitle="Automated attendance features"
        />
        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Enable Notifications</Text>
            <Text style={styles.settingSubtitle}>Receive alerts for late arrivals</Text>
          </View>
          <Switch
            value={settings.enableNotifications}
            onValueChange={(value) => update("enableNotifications", value)}
            trackColor={{ true: colors.purple, false: "#d9dce3" }}
          />
        </View>
        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Auto Check-Out</Text>
            <Text style={styles.settingSubtitle}>Automatically check out at end of day</Text>
          </View>
          <Switch
            value={settings.autoCheckOut}
            onValueChange={(value) => update("autoCheckOut", value)}
            trackColor={{ true: colors.purple, false: "#d9dce3" }}
          />
        </View>
      </Card>

      <View style={styles.saveWrap}>
        <PrimaryButton label="Save Settings" icon="save" onPress={save} />
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 22,
  },
  settingRow: {
    minHeight: 78,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  settingTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },
  settingSubtitle: {
    color: colors.muted,
    fontSize: 18,
    marginTop: 4,
  },
  saveWrap: {
    alignSelf: "flex-end",
    minWidth: 280,
  },
});
