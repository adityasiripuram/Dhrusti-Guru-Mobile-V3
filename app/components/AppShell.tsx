import { Feather } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React, { ReactNode, useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";

type MenuItem = {
  label: string;
  href: string;
  icon: keyof typeof Feather.glyphMap;
};

const menuItems: MenuItem[] = [
  { label: "Dashboard", href: "/(tabs)", icon: "grid" },
  { label: "Check-In", href: "/(tabs)/check-in", icon: "user-check" },
  { label: "Check-Out", href: "/(tabs)/check-out", icon: "user-minus" },
  {
    label: "Register Teacher",
    href: "/(tabs)/register-teacher",
    icon: "user-plus",
  },
  { label: "Reports", href: "/(tabs)/reports", icon: "file-text" },
  { label: "Manage Teachers", href: "/(tabs)/teachers", icon: "users" },
  { label: "Settings", href: "/(tabs)/settings", icon: "settings" },
];

export function AppShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { logout, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const initial = useMemo(() => {
    return (user?.name || user?.email || "A").trim().charAt(0).toUpperCase();
  }, [user]);

  const navigate = (href: string) => {
    setMenuOpen(false);
    router.push(href as never);
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.replace("/(auth)");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          accessibilityLabel="Open menu"
          onPress={() => setMenuOpen(true)}
          style={styles.menuButton}
        >
          <Feather name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>

      <Modal transparent visible={menuOpen} animationType="fade">
        <View style={styles.modalRoot}>
          <View style={styles.drawer}>
            <View style={styles.brandRow}>
              <View style={styles.logo}>
                <Feather name="smile" size={30} color="#fff" />
              </View>
              <View style={styles.brandText}>
                <Text style={styles.brandTitle}>Dhrusti-Guru</Text>
                <Text style={styles.brandSubtitle}>Attendance System</Text>
              </View>
              <TouchableOpacity
                accessibilityLabel="Close menu"
                onPress={() => setMenuOpen(false)}
                style={styles.closeButton}
              >
                <Feather name="x" size={30} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.menuList}>
              {menuItems.map((item) => {
                const isActive =
                  item.href === "/(tabs)"
                    ? pathname === "/" || pathname === "/(tabs)"
                    : pathname.includes(item.href.replace("/(tabs)/", ""));

                return (
                  <TouchableOpacity
                    key={item.href}
                    onPress={() => navigate(item.href)}
                    style={[styles.drawerItem, isActive && styles.activeItem]}
                  >
                    <Feather name={item.icon} size={26} color="#e7e4ff" />
                    <Text style={styles.drawerItemText}>{item.label}</Text>
                  </TouchableOpacity>
                );
              })}

              <TouchableOpacity onPress={handleLogout} style={styles.drawerItem}>
                <Feather name="log-out" size={26} color="#ffe0e0" />
                <Text style={styles.drawerItemText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Pressable
            accessibilityLabel="Close menu overlay"
            onPress={() => setMenuOpen(false)}
            style={styles.scrim}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  header: {
    minHeight: 92,
    borderBottomWidth: 1,
    borderBottomColor: "#e1e4eb",
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 14,
  },
  menuButton: {
    width: 58,
    height: 58,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4c39d8",
    shadowColor: "#4c39d8",
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#050816",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 18,
    color: "#5f6b80",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eeebff",
  },
  avatarText: {
    color: "#4c39d8",
    fontSize: 20,
    fontWeight: "800",
  },
  content: {
    padding: 22,
    gap: 22,
  },
  modalRoot: {
    flex: 1,
    flexDirection: "row",
  },
  drawer: {
    width: "70%",
    maxWidth: 390,
    backgroundColor: "#4734d1",
    paddingHorizontal: 22,
    paddingTop: 38,
  },
  scrim: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.42)",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 48,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },
  brandText: {
    flex: 1,
  },
  brandTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "900",
  },
  brandSubtitle: {
    color: "#d9d4ff",
    fontSize: 18,
  },
  closeButton: {
    width: 50,
    height: 50,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.13)",
  },
  menuList: {
    gap: 14,
  },
  drawerItem: {
    minHeight: 64,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 26,
  },
  activeItem: {
    backgroundColor: "rgba(255, 255, 255, 0.18)",
  },
  drawerItemText: {
    color: "#e7e4ff",
    fontSize: 22,
    fontWeight: "800",
  },
});
