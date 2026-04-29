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

];
