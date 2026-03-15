import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Employee, GradeLevel, User } from "@/types";

export interface AppState {
  employees: Employee[];
  gradeLevels: GradeLevel[];
  user: User | null;
  isLoading: boolean;
}

const initialState: AppState = {
  employees: [],
  gradeLevels: [],
  user: null,
  isLoading: true,
};

type HydratePayload = {
  employees: Employee[];
  gradeLevels: GradeLevel[];
  user: User | null;
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    hydrateFromStorage: (state, action: PayloadAction<HydratePayload>) => {
      state.employees = action.payload.employees;
      state.gradeLevels = action.payload.gradeLevels;
      state.user = action.payload.user;
      state.isLoading = false;
    },
    addEmployee: (
      state,
      action: PayloadAction<Omit<Employee, "id" | "createdAt">>,
    ) => {
      const newEmployee: Employee = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.employees.push(newEmployee);
    },
    updateEmployee: (
      state,
      action: PayloadAction<{ id: string; changes: Partial<Employee> }>,
    ) => {
      const employee = state.employees.find((e) => e.id === action.payload.id);
      if (!employee) return;
      Object.assign(employee, action.payload.changes);
    },
    deleteEmployee: (state, action: PayloadAction<string>) => {
      state.employees = state.employees.filter((e) => e.id !== action.payload);
    },
    addGradeLevel: (
      state,
      action: PayloadAction<Omit<GradeLevel, "id" | "createdAt">>,
    ) => {
      const newGradeLevel: GradeLevel = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      state.gradeLevels.push(newGradeLevel);
    },
    deleteGradeLevel: (state, action: PayloadAction<string>) => {
      const gradeLevelId = action.payload;
      state.gradeLevels = state.gradeLevels.filter((g) => g.id !== gradeLevelId);
      state.employees = state.employees.map((e) =>
        e.gradeLevel === gradeLevelId ? { ...e, gradeLevel: undefined } : e,
      );
    },
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const {
  hydrateFromStorage,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  addGradeLevel,
  deleteGradeLevel,
  login,
  logout,
} = appSlice.actions;

export default appSlice.reducer;

