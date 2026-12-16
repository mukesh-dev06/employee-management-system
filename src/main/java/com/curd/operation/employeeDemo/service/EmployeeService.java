package com.curd.operation.employeeDemo.service;

import java.util.List;

import com.curd.operation.employeeDemo.entity.Employee;

public interface EmployeeService {

	public List<Employee> getAllEmployees();
	public Employee saveEmployee(Employee employee);
	public Employee getEmployee(Long id);
	public void deleteEmployee(Long id);
	Employee updateEmployee(Long id, Employee updatedEmployee);
}
