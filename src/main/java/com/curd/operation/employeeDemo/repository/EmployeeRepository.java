package com.curd.operation.employeeDemo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.curd.operation.employeeDemo.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long>{
}
