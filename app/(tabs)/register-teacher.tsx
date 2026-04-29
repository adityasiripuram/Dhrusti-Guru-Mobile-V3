import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { AppShell } from "../components/AppShell";
import {
  Card,
  Field,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  SelectLike,
} from "../components/Ui";
import { departments } from "../data/teachers";
import { apiService } from "../services/api";

const nextOption = (items: string[], current: string) => {
  const index = items.indexOf(current);
  return items[(index + 1) % items.length];
};

export default function RegisterTeacherScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [department, setDepartment] = useState("Select department");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setDepartment("Select department");
  };

  const handleSubmit = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !subject.trim() ||
      department === "Select department"
    ) {
      Alert.alert(
        "Missing details",
        "Full name, email, phone, subject, and department are required.",
      );
      return;
    }

    try {
      await apiService.registerTeacher({
        fullName: name,
        email,
        phone,
        subject,
        department,
      });
    } catch (error) {
      Alert.alert(
        "Registration failed",
        error instanceof Error ? error.message : "Unable to register teacher.",
      );
      return;
    }

    Alert.alert("Teacher registered", `${name} has been added.`);
    resetForm();
  };

  return (
    <AppShell title="Register New Teacher">
      <Card>
        <SectionHeader
          icon="user-plus"
          tone="purple"
          title="Teacher Information"
          subtitle="Fill in details and capture face photo"
        />

        <View style={styles.divider} />

        <Field
          label="Full Name *"
          placeholder="John Doe"
          value={name}
          onChangeText={setName}
        />
        <Field
          label="Email *"
          placeholder="john@school.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <Field
          label="Phone"
          placeholder="+1 234 567 890"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <Field
          label="Subject *"
          placeholder="Chemistry"
          value={subject}
          onChangeText={setSubject}
        />
        <SelectLike
          label="Department *"
          value={department}
          onPress={() =>
            setDepartment(
              department === "Select department"
                ? departments[0]
                : nextOption(departments, department),
            )
          }
        />

        <View style={styles.divider} />

        <SecondaryButton
          label="Open Camera"
          icon="camera"
          onPress={() => Alert.alert("Camera", "Face capture can be connected here.")}
        />

        <View style={styles.buttons}>
          <SecondaryButton label="Cancel" onPress={resetForm} />
          <PrimaryButton label="Register Teacher" onPress={handleSubmit} />
        </View>
      </Card>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: "#dde2ea",
    marginVertical: 8,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 16,
  },
});
