package com.curd.operation.employeeDemo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.CachePut;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.Caching;
import org.springframework.stereotype.Service;

import com.curd.operation.employeeDemo.entity.Employee;
import com.curd.operation.employeeDemo.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository repository;

    // GET ALL EMPLOYEES
    @Override
    @Cacheable(value = "employeeList")
    public List<Employee> getAllEmployees() {
        System.out.println("Fetching all employees from database");
        return repository.findAll();
    }

    // CREATE EMPLOYEE
    @Override
    @CacheEvict(value = "employeeList", allEntries = true)
    public Employee saveEmployee(Employee employee) {
        System.out.println("Saving employee into database");
        System.out.println("Employee Name: " + employee.getEname());
        System.out.println("Employee Salary: " + employee.getSalary());
        System.out.println("Department: " + employee.getDepartment());
        return repository.save(employee);
    }

    // UPDATE EMPLOYEE
    @Override
    @Caching(
        put = {
            @CachePut(value = "employees", key = "#id")
        },
        evict = {
            @CacheEvict(value = "employeeList", allEntries = true)
        }
    )
    public Employee updateEmployee(Long id, Employee updatedEmployee) {
        Employee employee = repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Employee not found: " + id)
                );

        employee.setEname(updatedEmployee.getEname());
        employee.setDepartment(updatedEmployee.getDepartment());
        System.out.println("Updating employee in database: " + id);
        return repository.save(employee);
    }

    // GET EMPLOYEE BY ID
    @Override
    @Cacheable(value = "employees", key = "#id")
    public Employee getEmployee(Long id) {
        System.out.println("Fetching employee from database: " + id);
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Employee not found: " + id)
                );
    }

    // DELETE EMPLOYEE
    @Override
    @Caching(
        evict = {
            @CacheEvict(value = "employees", key = "#id"),
            @CacheEvict(value = "employeeList", allEntries = true)
        }
    )
    public void deleteEmployee(Long id) {
        System.out.println("Deleting employee from database: " + id);
        repository.deleteById(id);
    }
}