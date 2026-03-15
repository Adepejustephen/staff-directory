"use client";

import React, { useState } from "react";
import { GradeLevel } from "@/types";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Input from "./ui/Input";
import { IconTrash, IconUsers } from "@/components/icons";

interface GradeLevelManagerProps {
  gradeLevels: GradeLevel[];
  employeeCount: (gradeLevelId: string) => number;
  onAdd: (gradeLevel: Omit<GradeLevel, "id" | "createdAt">) => void;
  onDelete: (id: string) => void;
}

export default function GradeLevelManager({
  gradeLevels,
  employeeCount,
  onAdd,
  onDelete,
}: GradeLevelManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onAdd(formData);
      setFormData({ name: "", description: "" });
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-gray-900">Grade Levels</h3>
        {!isAdding && (
          <Button size="sm" onClick={() => setIsAdding(true)}>
            + Add Grade Level
          </Button>
        )}
      </div>

      {isAdding && (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input
              label="Grade Level Name"
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="e.g. LVL1, Senior, Junior"
              required
            />
            <Input
              label="Description (Optional)"
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Brief description"
            />
            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsAdding(false);
                  setFormData({ name: "", description: "" });
                }}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Add
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {gradeLevels.map((gradeLevel) => (
          <Card key={gradeLevel.id}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900">
                  {gradeLevel.name}
                </h4>
                {gradeLevel.description && (
                  <p className="text-xs text-gray-600 mt-1">
                    {gradeLevel.description}
                  </p>
                )}
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete ${gradeLevel.name}? This will unassign all employees from this grade level.`,
                    )
                  ) {
                    onDelete(gradeLevel.id);
                  }
                }}
              >
                <IconTrash className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <IconUsers className="w-3.5 h-3.5 mr-1" />
              {employeeCount(gradeLevel.id)} employees
            </div>
          </Card>
        ))}
      </div>

      {gradeLevels.length === 0 && !isAdding && (
        <div className="text-center py-8 text-gray-500 text-sm">
          No grade levels yet. Create one to get started.
        </div>
      )}
    </div>
  );
}
