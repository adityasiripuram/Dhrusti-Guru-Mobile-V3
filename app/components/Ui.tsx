import { Feather } from "@expo/vector-icons";
import React, { ReactNode } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

export const colors = {
  purple: "#4c39d8",
  text: "#050816",
  muted: "#627087",
  border: "#dde2ea",
  surface: "#fff",
  page: "#f5f6fa",
  green: "#16b69f",
  orange: "#ff6b16",
  red: "#ef3340",
};

export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function IconBadge({
  name,
  tone = "purple",
}: {
  name: keyof typeof Feather.glyphMap;
  tone?: "purple" | "green" | "orange" | "red";
}) {
  const palette = {
    purple: ["#eeeaff", colors.purple],
    green: ["#e6faf6", colors.green],
    orange: ["#fff0dc", colors.orange],
    red: ["#ffe8ec", colors.red],
  }[tone];

  return (
    <View style={[styles.iconBadge, { backgroundColor: palette[0] }]}>
      <Feather name={name} size={26} color={palette[1]} />
    </View>
  );
}

export function StatCard({
  icon,
  tone,
  value,
  label,
}: {
  icon: keyof typeof Feather.glyphMap;
  tone: "purple" | "green" | "orange" | "red";
  value: string | number;
  label: string;
}) {
  return (
    <Card>
      <IconBadge name={icon} tone={tone} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
  );
}

export function SectionHeader({
  icon,
  tone,
  title,
  subtitle,
}: {
  icon: keyof typeof Feather.glyphMap;
  tone: "purple" | "green" | "orange" | "red";
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <IconBadge name={icon} tone={tone} />
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

export function Field({
  label,
  rightIcon,
  ...props
}: TextInputProps & {
  label: string;
  rightIcon?: keyof typeof Feather.glyphMap;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrap}>
        <TextInput
          placeholderTextColor="#66748a"
          style={styles.input}
          {...props}
        />
        {rightIcon ? <Feather name={rightIcon} size={22} color="#111827" /> : null}
      </View>
    </View>
  );
}

export function SelectLike({
  label,
  value,
  onPress,
}: {
  label: string;
  value: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity onPress={onPress} style={styles.select}>
        <Text style={styles.selectText}>{value}</Text>
        <Feather name="chevron-down" size={22} color="#9aa3af" />
      </TouchableOpacity>
    </View>
  );
}

export function PrimaryButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.primaryButton}>
      {icon ? <Feather name={icon} size={22} color="#fff" /> : null}
      <Text style={styles.primaryText}>{label}</Text>
    </TouchableOpacity>
  );
}

export function SecondaryButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.secondaryButton}>
      {icon ? <Feather name={icon} size={22} color="#111827" /> : null}
      <Text style={styles.secondaryText}>{label}</Text>
    </TouchableOpacity>
  );
}

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 24,
    gap: 12,
    shadowColor: "#1f2937",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  iconBadge: {
    width: 60,
    height: 60,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    marginTop: 12,
    color: colors.text,
    fontSize: 36,
    fontWeight: "900",
  },
  statLabel: {
    color: colors.muted,
    fontSize: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "900",
  },
  sectionSubtitle: {
    color: colors.muted,
    fontSize: 18,
  },
  fieldWrap: {
    gap: 10,
  },
  label: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  inputWrap: {
    minHeight: 66,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    gap: 12,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 24,
    outlineStyle: "none" as never,
  },
  select: {
    minHeight: 66,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  selectText: {
    color: colors.muted,
    fontSize: 22,
  },
  primaryButton: {
    minHeight: 58,
    borderRadius: 8,
    backgroundColor: colors.purple,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
  },
  primaryText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  secondaryButton: {
    minHeight: 56,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 24,
  },
  secondaryText: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
});
