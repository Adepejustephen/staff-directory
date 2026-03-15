"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Employee, City } from "@/types";
import EmployeeCard from "@/components/EmployeeCard";
import EmployeeForm from "@/components/EmployeeForm";
import EmployeeDetail from "@/components/EmployeeDetail";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { fetchCities } from "@/lib/api";
import { IconUsers } from "@/components/icons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addEmployee, deleteEmployee, updateEmployee } from "@/store/appSlice";

export default function EmployeesPage() {
  const user = useAppSelector((s) => s.app.user);
  const employees = useAppSelector((s) => s.app.employees);
  const gradeLevels = useAppSelector((s) => s.app.gradeLevels);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [cities, setCities] = useState<City[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGradeLevel, setFilterGradeLevel] = useState("");
  const [isLoadingCities, setIsLoadingCities] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  useEffect(() => {
    const loadCities = async () => {
      setIsLoadingCities(true);
      const data = await fetchCities();
      setCities(data);
      setIsLoadingCities(false);
    };
    loadCities();
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesGradeLevel =
        !filterGradeLevel || employee.gradeLevel === filterGradeLevel;

      return matchesSearch && matchesGradeLevel;
    });
  }, [employees, searchTerm, filterGradeLevel]);

  const handleAddEmployee = (employee: Omit<Employee, "id" | "createdAt">) => {
    dispatch(addEmployee(employee));
    setIsAddModalOpen(false);
  };

  const handleEditEmployee = (employee: Omit<Employee, "id" | "createdAt">) => {
    if (selectedEmployee) {
      dispatch(updateEmployee({ id: selectedEmployee.id, changes: employee }));
      setIsEditModalOpen(false);
      setSelectedEmployee(null);
    }
  };

  const handleViewEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsViewModalOpen(true);
  };

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsEditModalOpen(true);
    setIsViewModalOpen(false);
  };

  const handleDeleteEmployee = (id: string) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      dispatch(deleteEmployee(id));
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-xl font-semibold text-gray-900 mb-1">
              Employees
            </h1>
            <p className="text-xs text-gray-600">
              {filteredEmployees.length}{" "}
              {filteredEmployees.length === 1 ? "employee" : "employees"}
              {searchTerm || filterGradeLevel ? " (filtered)" : ""}
            </p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            + Add Employee
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Search by name, role, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select
              value={filterGradeLevel}
              onChange={(e) => setFilterGradeLevel(e.target.value)}
              options={[
                { value: "", label: "All Grade Levels" },
                ...gradeLevels.map((gl) => ({ value: gl.id, label: gl.name })),
                { value: "no-grade", label: "No Grade Level" },
              ]}
            />
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <IconUsers className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              {employees.length === 0
                ? "No employees yet"
                : "No employees found"}
            </h3>
            <p className="text-xs text-gray-600 mb-6">
              {employees.length === 0
                ? "Get started by adding your first employee to the directory."
                : "Try adjusting your search or filter criteria."}
            </p>
            {employees.length === 0 && (
              <Button onClick={() => setIsAddModalOpen(true)}>
                Add Your First Employee
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                gradeLevels={gradeLevels}
                onView={handleViewEmployee}
                onEdit={handleEditClick}
                onDelete={handleDeleteEmployee}
              />
            ))}
          </div>
        )}

        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add New Employee"
          size="lg"
        >
          {isLoadingCities ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="text-xs text-gray-600 mt-2">
                Loading location data...
              </p>
            </div>
          ) : (
            <EmployeeForm
              gradeLevels={gradeLevels}
              cities={cities}
              onSubmit={handleAddEmployee}
              onCancel={() => setIsAddModalOpen(false)}
            />
          )}
        </Modal>

        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedEmployee(null);
          }}
          title="Edit Employee"
          size="lg"
        >
          {selectedEmployee && (
            <EmployeeForm
              employee={selectedEmployee}
              gradeLevels={gradeLevels}
              cities={cities}
              onSubmit={handleEditEmployee}
              onCancel={() => {
                setIsEditModalOpen(false);
                setSelectedEmployee(null);
              }}
            />
          )}
        </Modal>

        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false);
            setSelectedEmployee(null);
          }}
          title="Employee Details"
          size="xl"
        >
          {selectedEmployee && (
            <EmployeeDetail
              employee={selectedEmployee}
              gradeLevels={gradeLevels}
              onEdit={() => handleEditClick(selectedEmployee)}
              onClose={() => {
                setIsViewModalOpen(false);
                setSelectedEmployee(null);
              }}
            />
          )}
        </Modal>
      </div>
    </div>
  );
}
