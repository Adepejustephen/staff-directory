"use client";

import React from "react";
import { Employee, GradeLevel } from "@/types";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { IconBuilding, IconMapPin, IconTrash } from "@/components/icons";

interface EmployeeCardProps {
  employee: Employee;
  gradeLevels: GradeLevel[];
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeeCard({
  employee,
  gradeLevels,
  onView,
  onEdit,
  onDelete,
}: EmployeeCardProps) {
  const gradeLevel = gradeLevels.find((gl) => gl.id === employee.gradeLevel);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-900 mb-1">
            {employee.name}
          </h3>
          <p className="text-xs text-gray-600">{employee.role}</p>
        </div>
        {gradeLevel && (
          <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full font-medium">
            {gradeLevel.name}
          </span>
        )}
      </div>

      <div className="space-y-1 mb-4">
        <div className="flex items-center text-xs text-gray-600">
          <IconBuilding className="w-3.5 h-3.5 mr-2" />
          {employee.department}
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <IconMapPin className="w-3.5 h-3.5 mr-2" />
          {employee.city || employee.state}, {employee.country}
        </div>
      </div>

      <div className="flex space-x-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onView(employee)}
          className="flex-1"
        >
          View
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onEdit(employee)}
          className="flex-1"
        >
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(employee.id)}
        >
          <IconTrash className="w-3.5 h-3.5" />
        </Button>
      </div>
    </Card>
  );
}
