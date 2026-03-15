"use client";

import React, { useMemo, useState } from "react";
import { Employee, GradeLevel, City } from "@/types";
import Input from "./ui/Input";
import Select from "./ui/Select";
import Button from "./ui/Button";

interface EmployeeFormProps {
  employee?: Employee;
  gradeLevels: GradeLevel[];
  cities: City[];
  onSubmit: (employee: Omit<Employee, "id" | "createdAt">) => void;
  onCancel: () => void;
}

export default function EmployeeForm({
  employee,
  gradeLevels,
  cities,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState({
    name: employee?.name || "",
    country: employee?.country || "",
    state: employee?.state || "",
    city: employee?.city || "",
    address: employee?.address || "",
    role: employee?.role || "",
    department: employee?.department || "",
    gradeLevel: employee?.gradeLevel || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
  });

  const countries = useMemo(() => {
    return Array.from(new Set(cities.map((c) => c.country))).sort();
  }, [cities]);

  const states = useMemo(() => {
    if (!formData.country) return [];
    return Array.from(
      new Set(
        cities
          .filter((c) => c.country === formData.country)
          .map((c) => c.subcountry),
      ),
    ).sort();
  }, [cities, formData.country]);

  const filteredCities = useMemo((): City[] => {
    if (!formData.country || !formData.state) return [];
    return cities.filter(
      (c) => c.country === formData.country && c.subcountry === formData.state,
    );
  }, [cities, formData.country, formData.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (name === "country") {
      setFormData((prev) => ({ ...prev, country: value, state: "", city: "" }));
      return;
    }
    if (name === "state") {
      setFormData((prev) => ({ ...prev, state: value, city: "" }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        placeholder="Enter full name"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label="Country"
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
          options={[
            { value: "", label: "Select country" },
            ...countries.map((c) => ({ value: c, label: c })),
          ]}
        />

        <Select
          label="State/Province"
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
          disabled={!formData.country}
          options={[
            { value: "", label: "Select state" },
            ...states.map((s) => ({ value: s, label: s })),
          ]}
        />
      </div>

      <Select
        label="City"
        name="city"
        value={formData.city}
        onChange={handleChange}
        disabled={!formData.state}
        options={[
          { value: "", label: "Select city" },
          ...filteredCities.map((c) => ({ value: c.name, label: c.name })),
        ]}
      />

      <Input
        label="Address"
        name="address"
        value={formData.address}
        onChange={handleChange}
        required
        placeholder="Street address"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
          placeholder="e.g. Software Engineer"
        />

        <Input
          label="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
          placeholder="e.g. Engineering"
        />
      </div>

      <Select
        label="Grade Level (Optional)"
        name="gradeLevel"
        value={formData.gradeLevel}
        onChange={handleChange}
        options={[
          { value: "", label: "No grade level" },
          ...gradeLevels.map((gl) => ({ value: gl.id, label: gl.name })),
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Email (Optional)"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="email@example.com"
        />

        <Input
          label="Phone (Optional)"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+1234567890"
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {employee ? "Update" : "Add"} Employee
        </Button>
      </div>
    </form>
  );
}
