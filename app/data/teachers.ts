export type Teacher = {
  id: string;
  name: string;
  employeeId: string;
  email: string;
  phone?: string;
  subject?: string;
  department: string;
  designation: string;
  status: "active" | "inactive";
  joined: string;
  checkedIn?: boolean;
};

export const departments = [
  "Mathematics",
  "Science",
  "English",
  "Computer Science",
  "History",
  "Physical Education",
  "Arts",
  "Administration",
];

export const designations = [
  "Head of Department",
  "Senior Teacher",
  "Teacher",
  "Assistant Teacher",
  "Reception Staff",
];

export const teachers: Teacher[] = [
  {
    id: "297c358b-ca98-45f4-b400-aa597b475d77",
    name: "Dr. Sarah Mitchell",
    employeeId: "EMP-001",
    email: "sarah.mitchell@school.com",
    department: "Mathematics",
    designation: "Head of Department",
    status: "active",
    joined: "Mar 15, 2022",
  },
  {
    id: "2",
    name: "James Anderson",
    employeeId: "EMP-002",
    email: "james.anderson@school.com",
    department: "Science",
    designation: "Senior Teacher",
    status: "active",
    joined: "Aug 20, 2021",
  },
  {
    id: "3",
    name: "Maria Garcia",
    employeeId: "EMP-003",
    email: "maria.garcia@school.com",
    department: "English",
    designation: "Teacher",
    status: "active",
    joined: "Jan 10, 2023",
  },
  {
    id: "4",
    name: "Robert Chen",
    employeeId: "EMP-004",
    email: "robert.chen@school.com",
    department: "Computer Science",
    designation: "Senior Teacher",
    status: "active",
    joined: "Jul 1, 2020",
  },
  {
    id: "5",
    name: "Lisa Thompson",
    employeeId: "EMP-005",
    email: "lisa.thompson@school.com",
    department: "History",
    designation: "Teacher",
    status: "active",
    joined: "Jun 15, 2023",
  },
  {
    id: "6",
    name: "David Park",
    employeeId: "EMP-006",
    email: "david.park@school.com",
    department: "Physical Education",
    designation: "Teacher",
    status: "active",
    joined: "Nov 1, 2022",
  },
  {
    id: "7",
    name: "Emma Wilson",
    employeeId: "EMP-007",
    email: "emma.wilson@school.com",
    department: "Arts",
    designation: "Teacher",
    status: "active",
    joined: "Feb 7, 2024",
  },
  {
    id: "8",
    name: "Aditya Siripuram",
    employeeId: "EMP-008",
    email: "aditya@school.com",
    department: "Administration",
    designation: "Reception Staff",
    status: "active",
    joined: "Mar 17, 2026",
  },
];
