import Employee from "./models/Employee";
import { Department } from "./models/Department";
import Manager from "./models/Manager";

import EmployeeService, {
    EmployeeRole
} from "./services/EmployeeService";

const service = new EmployeeService();

// Creating Employees

const emp1 = new Employee(
    101,
    "Thirumalesh",
    "thiru@gmail.com",
    30000,
    true
);

const emp2 = new Employee(
    102,
    "Rahul",
    "rahul@gmail.com",
    35000,
    true
);

// Creating Manager

const manager = new Manager(
    103,
    "Kiran",
    "kiran@gmail.com",
    50000,
    5
);

// Creating Department

const department = new Department(1, "IT");

// Adding Employees

console.log("\nAdding Employees");

service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(manager);

// Display Employees

console.log("\nEmployee Details");

service.displayEmployees();

// Updating Salary

console.log("\nUpdating Salary");

service.updateSalary(101, 40000);

// Department Details

console.log("\nDepartment Details");

department.displayDepartment();

// Manager Details

console.log("\nManager Details");

manager.displayManager();

// Deleting Employee

console.log("\nDeleting Employee");

service.deleteEmployee(102);

// Final Employee List

console.log("\nFinal Employee List");

service.displayEmployees();

// TypeScript Data Types

const employeeName: string = "Thirumalesh";

const employeeAge: number = 22;

const employeeActive: boolean = true;

const skills: string[] = [
    "Java",
    "TypeScript",
    "SQL"
];

const employeeRole: EmployeeRole = "Developer";

const employeeCode: string | number = 101;

const employeeObject: {
    name: string;
    salary: number;
} = {
    name: employeeName,
    salary: 40000
};

// Function

function calculateBonus(
    salary: number,
    percentage: number
): number {

    return salary * percentage / 100;
}

// Display Other Types

console.log("\nOther TypeScript Types");

console.log(employeeName);
console.log(employeeAge);
console.log(employeeActive);
console.log(skills);
console.log(employeeRole);
console.log(employeeCode);
console.log(employeeObject);

console.log(
    "Bonus:",
    calculateBonus(40000, 10)
);