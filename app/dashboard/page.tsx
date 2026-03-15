"use client";

import React, { useEffect } from "react";

import { useRouter } from "next/navigation";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import GradeLevelManager from "@/components/GradeLevelManager";
import {
  IconBadgeCheck,
  IconBuilding,
  IconGlobe,
  IconPlus,
  IconUsers,
} from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addGradeLevel, deleteGradeLevel } from "@/store/appSlice";

export default function DashboardPage() {
  const user = useAppSelector((s) => s.app.user);
  const employees = useAppSelector((s) => s.app.employees);
  const gradeLevels = useAppSelector((s) => s.app.gradeLevels);
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  const totalEmployees = employees.length;
  const departments = Array.from(
    new Set(employees.map((e) => e.department)),
  ).length;
  const countries = Array.from(new Set(employees.map((e) => e.country))).length;

  const employeesWithGrade = employees.filter((e) => e.gradeLevel).length;

  const getEmployeeCountByGrade = (gradeLevelId: string) => {
    return employees.filter((e) => e.gradeLevel === gradeLevelId).length;
  };

  const handleAddGradeLevel = (gradeLevel: {
    name: string;
    description?: string;
  }) => {
    dispatch(addGradeLevel(gradeLevel));
  };

  const handleDeleteGradeLevel = (id: string) => {
    dispatch(deleteGradeLevel(id));
  };

  return (
    <div className="min-h-screen">
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {" "}
        <div className="mb-8">
          {" "}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>{" "}
          <p className="text-sm text-gray-600">
            Overview of your organization
          </p>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {" "}
          <Card>
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <div>
                {" "}
                <p className="text-xs text-gray-600 mb-1">
                  Total Employees
                </p>{" "}
                <p className="text-2xl font-bold text-gray-900">
                  {" "}
                  {totalEmployees}
                </p>{" "}
              </div>{" "}
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                {" "}
                <IconUsers className="w-6 h-6 text-indigo-600" />
              </div>{" "}
            </div>{" "}
          </Card>{" "}
          <Card>
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <div>
                {" "}
                <p className="text-xs text-gray-600 mb-1">Departments</p>{" "}
                <p className="text-2xl font-bold text-gray-900">
                  {" "}
                  {departments}
                </p>{" "}
              </div>{" "}
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                {" "}
                <IconBuilding className="w-6 h-6 text-purple-600" />
              </div>{" "}
            </div>{" "}
          </Card>{" "}
          <Card>
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <div>
                {" "}
                <p className="text-xs text-gray-600 mb-1">Countries</p>{" "}
                <p className="text-2xl font-bold text-gray-900">
                  {" "}
                  {countries}
                </p>{" "}
              </div>{" "}
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                {" "}
                <IconGlobe className="w-6 h-6 text-green-600" />
              </div>{" "}
            </div>{" "}
          </Card>{" "}
          <Card>
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <div>
                {" "}
                <p className="text-xs text-gray-600 mb-1">Grade Levels</p>{" "}
                <p className="text-2xl font-bold text-gray-900">
                  {" "}
                  {gradeLevels.length}
                </p>{" "}
                <p className="text-xs text-gray-500 mt-1">
                  {" "}
                  {employeesWithGrade}
                  assigned
                </p>{" "}
              </div>{" "}
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                {" "}
                <IconBadgeCheck className="w-6 h-6 text-orange-600" />
              </div>{" "}
            </div>{" "}
          </Card>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {" "}
          <Card className="lg:col-span-2">
            {" "}
            <h3 className="text-base font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>{" "}
            <div className="grid grid-cols-2 gap-3">
              {" "}
              <Button
                variant="primary"
                onClick={() => router.push("/employees")}
                className="flex items-center justify-center space-x-2"
              >
                {" "}
                <IconPlus className="w-4 h-4" />
                <span>Add Employee</span>{" "}
              </Button>{" "}
              <Button
                variant="secondary"
                onClick={() => router.push("/employees")}
                className="flex items-center justify-center space-x-2"
              >
                {" "}
                <IconUsers className="w-4 h-4" />
                <span>View All Employees</span>{" "}
              </Button>{" "}
            </div>{" "}
          </Card>{" "}
          <Card>
            {" "}
            <h3 className="text-base font-semibold text-gray-900 mb-2">
              Recent Activity
            </h3>{" "}
            <p className="text-xs text-gray-500">
              {" "}
              {totalEmployees > 0
                ? `${totalEmployees}

      employee ${totalEmployees !== 1 ? "s" : ""}

      in the system`
                : "No employees added yet"}
            </p>{" "}
          </Card>{" "}
        </div>{" "}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {" "}
          <GradeLevelManager
            gradeLevels={gradeLevels}
            employeeCount={getEmployeeCountByGrade}
            onAdd={handleAddGradeLevel}
            onDelete={handleDeleteGradeLevel}
          />{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
