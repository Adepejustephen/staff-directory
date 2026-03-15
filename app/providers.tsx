"use client";

import React, { ReactNode, useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store/store";
import { hydrateFromStorage } from "@/store/appSlice";
import type { Employee, GradeLevel, User } from "@/types";

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export default function Providers({ children }: { children: ReactNode }) {
  const [store] = useState(() => makeStore());

  useEffect(() => {
    const storedEmployees =
      safeParse<Employee[]>(localStorage.getItem("employees")) ?? [];
    const storedGradeLevels =
      safeParse<GradeLevel[]>(localStorage.getItem("gradeLevels")) ?? [];
    const storedUser = safeParse<User>(localStorage.getItem("user"));

    store.dispatch(
      hydrateFromStorage({
        employees: storedEmployees,
        gradeLevels: storedGradeLevels,
        user: storedUser,
      }),
    );
  }, [store]);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const state = store.getState().app;
      if (state.isLoading) return;

      localStorage.setItem("employees", JSON.stringify(state.employees));
      localStorage.setItem("gradeLevels", JSON.stringify(state.gradeLevels));

      if (state.user) {
        localStorage.setItem("user", JSON.stringify(state.user));
      } else {
        localStorage.removeItem("user");
      }
    });

    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
