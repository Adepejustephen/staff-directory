"use client";

import React from "react";
import { Employee, GradeLevel } from "@/types";
import Button from "./ui/Button";

interface EmployeeDetailProps {
  employee: Employee;
  gradeLevels: GradeLevel[];
  onEdit: () => void;
  onClose: () => void;
}

export default function EmployeeDetail({
  employee,
  gradeLevels,
  onEdit,
  onClose,
}: EmployeeDetailProps) {
  const gradeLevel = gradeLevels.find((gl) => gl.id === employee.gradeLevel);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            {employee.name}
          </h2>
          <p className="text-xs text-gray-600">{employee.role}</p>
        </div>
        {gradeLevel && (
          <span className="px-3 py-1.5 bg-indigo-100 text-indigo-700 text-xs rounded-full font-medium">
            {gradeLevel.name}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Contact Information
          </h3>
          <div className="space-y-3">
            {employee.email && (
              <div>
                <p className="text-xs text-gray-600">Email</p>
                <p className="text-xs text-gray-900">{employee.email}</p>
              </div>
            )}
            {employee.phone && (
              <div>
                <p className="text-xs text-gray-600">Phone</p>
                <p className="text-xs text-gray-900">{employee.phone}</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Location
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-600">Address</p>
              <p className="text-xs text-gray-900">{employee.address}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">City, State</p>
              <p className="text-xs text-gray-900">
                {employee.city || employee.state}, {employee.state}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Country</p>
              <p className="text-xs text-gray-900">{employee.country}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Employment Details
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-600">Department</p>
              <p className="text-xs text-gray-900">{employee.department}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Role</p>
              <p className="text-xs text-gray-900">{employee.role}</p>
            </div>
            {gradeLevel && (
              <div>
                <p className="text-xs text-gray-600">Grade Level</p>
                <p className="text-xs text-gray-900">{gradeLevel.name}</p>
                {gradeLevel.description && (
                  <p className="text-xs text-gray-500 mt-1">
                    {gradeLevel.description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            System Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-600">Employee ID</p>
              <p className="text-xs text-gray-900 font-mono">{employee.id}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Created At</p>
              <p className="text-xs text-gray-900">
                {new Date(employee.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button variant="primary" onClick={onEdit}>
          Edit Employee
        </Button>
      </div>
    </div>
  );
}
