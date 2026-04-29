import type { Teacher } from "../data/teachers";
import { authStorage } from "./authStorage";

// const API_BASE_URL = "http://192.168.29.71:4200/api/admin";
const API_BASE_URL = "https://dhrusti-guru-backend.onrender.com";
const TOKEN_KEY = "auth_token";
const DEFAULT_BRANCH_ID = "5f49f7d8-d550-4cde-b84e-8cabfbe1c083";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name?: string;
  branchId?: string;
}

export interface LoginResponse {
  accessToken?: string;
  token?: string;
  refreshToken?: string;
  user?: {
    id: string;
    name?: string;
    email: string;
    role?: string;
    branchId?: string;
  };
}

export interface SignupResponse {
  id: string;
  email: string;
  name: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
}

export interface BackendTeacher {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  department: string;
  createdAt: string;
  updatedAt?: string;
  branch?: {
    id: string;
    name?: string;
    address?: string | null;
    description?: string | null;
    createdAt?: string;
  };
}

export interface RegisterTeacherRequest {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  department: string;
  branch: {
    id: string;
  };
}

export interface AttendanceResponse {
  id: string;
  date: string;
  checkInTime: string;
  checkOutTime: string | null;
  totalHours: number | null;
  status: "Present" | "Left" | string;
  createdAt: string;
  teacher: BackendTeacher;
}

export interface DashboardSummary {
  totalTeachers: number;
  checkedIn: number;
  checkedOut: number;
  avgHours: number;
}

export interface AttendanceReport {
  totalPresent: number;
  avgWorkingHours: number;
  onTimeArrivals: number;
  weekly: number[];
}

export interface SystemSettings {
  schoolName: string;
  startTime: string;
  endTime: string;
  lateThreshold: string;
  halfDayHours: string;
  enableNotifications: boolean;
  autoCheckOut: boolean;
}

const formatJoinedDate = (createdAt?: string) => {
  if (!createdAt) return "";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(createdAt));
};

const shortEmployeeId = (id: string) => {
  return `EMP-${id.slice(0, 3).toUpperCase()}`;
};

const mapBackendTeacher = (teacher: BackendTeacher): Teacher => ({
  id: teacher.id,
  name: teacher.fullName,
  employeeId: shortEmployeeId(teacher.id),
  email: teacher.email,
  phone: teacher.phone,
  subject: teacher.subject,
  department: teacher.department,
  designation: teacher.subject || "Teacher",
  status: "active",
  joined: formatJoinedDate(teacher.createdAt),
});

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = await authStorage.getItem(TOKEN_KEY);

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`,
        );
      }

      const text = await response.text();
      return text ? JSON.parse(text) : (undefined as T);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Network error occurred");
    }
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>("/api/admin/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  }

  async signup(userData: SignupRequest): Promise<SignupResponse> {
    return this.request<SignupResponse>("/signup", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  async refreshToken(): Promise<RefreshTokenResponse> {
    return this.request<RefreshTokenResponse>("/refresh-token", {
      method: "POST",
    });
  }

  async getDashboardSummary(): Promise<DashboardSummary> {
    const teachers = await this.getTeachers();
    return {
      totalTeachers: teachers.length,
      checkedIn: teachers.filter((teacher) => teacher.checkedIn).length,
      checkedOut: 0,
      avgHours: 0,
    };
  }

  async getTeachers(): Promise<Teacher[]> {
    const teachers = await this.request<BackendTeacher[]>("/api/teachers");
    return teachers.map(mapBackendTeacher);
  }

  async registerTeacher(teacher: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    department: string;
    branchId?: string;
  }): Promise<Teacher> {
    const response = await this.request<BackendTeacher>("/api/teachers", {
      method: "POST",
      body: JSON.stringify({
        fullName: teacher.fullName,
        email: teacher.email,
        phone: teacher.phone,
        subject: teacher.subject,
        department: teacher.department,
        branch: {
          id: teacher.branchId || DEFAULT_BRANCH_ID,
        },
      } satisfies RegisterTeacherRequest),
    });

    return mapBackendTeacher(response);
  }

  async checkIn(teacherId: string): Promise<AttendanceResponse> {
    return this.request<AttendanceResponse>("/api/attendance/checkin", {
      method: "POST",
      body: JSON.stringify({ teacherId }),
    });
  }

  async checkOut(teacherId: string): Promise<AttendanceResponse> {
    return this.request<AttendanceResponse>("/api/attendance/checkout", {
      method: "POST",
      body: JSON.stringify({ teacherId }),
    });
  }

  async getAttendanceReport(params: {
    from: string;
    to: string;
    department: string;
  }): Promise<AttendanceReport> {
    const query = new URLSearchParams(params).toString();
    return this.request<AttendanceReport>(`/api/admin/reports?${query}`);
  }

  async saveSettings(settings: SystemSettings): Promise<SystemSettings> {
    return this.request<SystemSettings>("/api/admin/settings", {
      method: "PUT",
      body: JSON.stringify(settings),
    });
  }
}

export const apiService = new ApiService();
