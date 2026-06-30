// Task 1 - Employee Login Eligibility
let age = Number(prompt("Please enter your age:"));
let hasID = confirm("Do you have your Employee ID with you? (Click OK for Yes, Cancel for No)");
let attendancePercentage = Number(prompt("Please enter your attendance percentage (0-100):"));

if (age >= 18 && hasID && attendancePercentage >= 75) {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}

// Task 2 - Student Grade System
let marks = Number(prompt("Please enter student marks (0-100):"));

if (marks >= 90 && marks <= 100) {
    console.log("Grade A+");
} else if (marks >= 80 && marks <= 89) {
    console.log("Grade A");
} else if (marks >= 70 && marks <= 79) {
    console.log("Grade B");
} else if (marks >= 60 && marks <= 69) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Task 3 - ATM Withdrawal
let balance = 5000;
let withdraw = Number(prompt(`Please enter the amount you want to withdraw (in multiples of 100):`));

if (withdraw <= balance && withdraw % 100 === 0) {
    balance -= withdraw; // balance = balance - withdraw
    console.log("Transaction Successful");
    console.log(`Remaining Balance : ${balance}`);
} else {
    console.log("Transaction Failed: Invalid amount or insufficient balance.");
}

// Task 4 - Food Ordering App
let choice = Number(prompt("Please enter your choice number (1-5):"));

switch (choice) {
    case 1:
        console.log("You Ordered Pizza");
        break;
    case 2:
        console.log("You Ordered Burger");
        break;
    case 3:
        console.log("You Ordered Shawarma");
        break;
    case 4:
        console.log("You Ordered Biryani");
        break;
    case 5:
        console.log("You Ordered Juice");
        break;
    default:
        console.log("Invalid Choice");
}

// Task 5 - E-Commerce Discount
let purchaseAmount = Number(prompt("Please enter total purchase amount:"));
let isPremium = confirm("Are you a Premium User? (Click OK for Yes, Cancel for No)");
let discountPercentage = 0;

if (purchaseAmount > 5000 && isPremium) {
    discountPercentage = 20;
} else {
    discountPercentage = 10;
}

let discountAmount = (purchaseAmount * discountPercentage) / 100;
let finalPrice = purchaseAmount - discountAmount;

console.log(`Original Price: ${purchaseAmount}`);
console.log(`Discount: ${discountAmount} (${discountPercentage}%)`);
console.log(`Final Price: ${finalPrice}`);

// Task 6 - Attendance Report
for (let day = 1; day <= 30; day++) {
    console.log(`Day ${day} Present`);
}

// Task 7 - Even Number Generator
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Task 8 - Mobile Number Validation
let mobileNumber = prompt("Please enter your 10-digit mobile number:"); 
let firstChar = mobileNumber.charAt(0);

if (mobileNumber.length === 10 && (firstChar === '6' || firstChar === '7' || firstChar === '8' || firstChar === '9')) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}

// Task 9 - Shopping Cart
const cart = ["Milk", "Bread", "Egg", "Rice", "Oil"];

console.log(`First Item: ${cart[0]}`);
console.log(`Last Item: ${cart[cart.length - 1]}`);
console.log(`Total Items: ${cart.length}`);

// Task 10 - Employee Database
const employee = {
    name: "John Doe",
    salary: 50000,
    department: "Engineering",
    experience: 5
};

console.log(`Employee Name: ${employee.name}`);
console.log(`Department: ${employee.department}`);
console.log(`Experience: ${employee.experience} years`);

// Task 11 - Company ID Generator
let name = prompt("Please enter employee name:");
let id = prompt("Please enter numerical employee ID:");
let department = prompt("Please enter department branch:");

console.log(`Welcome ${name}`);
console.log(`Your Employee ID is EMP${id}`);
console.log(`Department : ${department}`);

// Task 12 - User Registration
let username = prompt("Please enter your full name for registration:");
let userAge = prompt("Please enter your current age:");
let acceptTerms = confirm("Do you accept the Terms and Conditions of our service?");

if (acceptTerms) {
    alert("Registered Successfully");
} else {
    alert("Registration Failed: You must accept the terms.");
}

// Task 13 - Salary Increment Calculator
let salary = Number(prompt("Please enter base salary amount:"));
let incrementPercentage = Number(prompt("Please enter increment percentage rate (e.g., 15):"));

let incrementAmount = (salary * incrementPercentage) / 100;
let newSalary = salary + incrementAmount;

console.log(`Old Salary: ${salary}`);
console.log(`Increment Amount: ${incrementAmount}`);
console.log(`New Salary: ${newSalary}`);

// Task 14 - Restaurant Bill Generator
let burgerPrice = Number(prompt("Please enter total price for Burgers ordered:"));
let pizzaPrice = Number(prompt("Please enter total price for Pizzas ordered:"));
let juicePrice = Number(prompt("Please enter total price for Juices ordered:"));

let subtotal = burgerPrice + pizzaPrice + juicePrice;
let gst = (subtotal * 18) / 100;
let grandTotal = subtotal + gst;

console.log(`Subtotal: ${subtotal}`);
console.log(`GST 18%: ${gst}`);
console.log(`Grand Total: ${grandTotal}`);

// Task 15 - Company Attendance Dashboard
const employeeAttendance = [
    { name: "Rahul", status: "Present" },
    { name: "Arun", status: "Absent" },
    { name: "Kamal", status: "Present" },
    { name: "Priya", status: "Present" },
    { name: "Divya", status: "Absent" }
];

let presentEmployees = [];
let absentEmployees = [];

for (let i = 0; i < employeeAttendance.length; i++) {
    if (employeeAttendance[i].status === "Present") {
        presentEmployees.push(employeeAttendance[i].name);
    } else {
        absentEmployees.push(employeeAttendance[i].name);
    }
}

console.log(`Present Employees: ${presentEmployees.join(", ")}`);
console.log(`Absent Employees: ${absentEmployees.join(", ")}`);
console.log(`Total Present: ${presentEmployees.length}`);
console.log(`Total Absent: ${absentEmployees.length}`);







// Mini Project
let employees = [
    { id: 101, name: "Rahul", salary: 30000, department: "HR", experience: 2 },
    { id: 102, name: "Priya", salary: 60000, department: "Development", experience: 6 }
];

// 1. Add Employee
function addEmployee(id, name, salary, department, experience) {
    const newEmp = { id, name, salary, department, experience };
    employees.push(newEmp);
    console.log(`✔️ Success: Added ${name} (ID: ${id})`);
}

// 2. View All Employees
function viewEmployees() {
    console.log("\n--- Employee Database ---");
    if (employees.length === 0) {
        console.log("No employees found.");
        return;
    }
    employees.forEach(emp => {
        console.log(`ID: ${emp.id} | Name: ${emp.name} | Dept: ${emp.department} | Salary: ₹${emp.salary} | Exp: ${emp.experience} yrs`);
    });
}

// 3. Search Employee by ID
function searchEmployee(id) {
    console.log(`\n🔍 Searching for Employee ID: ${id}...`);
    for (let i = 0; i < employees.length; i++) {
        if (employees[i].id === id) {
            console.log(`Found: ${employees[i].name} in ${employees[i].department} team.`);
            return employees[i];
        }
    }
    console.log("❌ Employee not found.");
    return null;
}

// 4. Calculate Salary with Bonus based on performance tier
function calculateSalaryWithBonus(id, performanceTier) {
    let emp = searchEmployee(id);
    if (!emp) return;

    let bonusPercent = 0;
    switch (performanceTier.toUpperCase()) {
        case "A": bonusPercent = 20; break;
        case "B": bonusPercent = 10; break;
        default: bonusPercent = 5;
    }

    let bonus = (emp.salary * bonusPercent) / 100;
    let totalPayout = emp.salary + bonus;
    console.log(`💰 Payout Details for ${emp.name}: Base: ₹${emp.salary} | Bonus Tier ${performanceTier} (${bonusPercent}%): ₹${bonus} | Total: ₹${totalPayout}`);
}

// 5. Check Experience Level
function checkExperienceLevel(id) {
    let emp = searchEmployee(id);
    if (!emp) return;

    let level = "";
    if (emp.experience >= 5) {
        level = "Senior";
    } else if (emp.experience >= 2) {
        level = "Mid-Level";
    } else {
        level = "Junior/Intern";
    }
    console.log(`📈 Experience Tracking: ${emp.name} is classified as a [${level}] professional.`);
}

// 6. Delete Employee
function deleteEmployee(id) {
    let initialLength = employees.length;
    employees = employees.filter(emp => emp.id !== id);
    
    if (employees.length < initialLength) {
        console.log(`🗑️ Employee with ID ${id} deleted successfully.`);
    } else {
        console.log(`❌ Action failed: ID ${id} does not exist.`);
    }
}

// --- DRIVER CODE TESTS ---
console.log("🚀 Initializing Employee Management System Execution Tests...");

// View Base Database
viewEmployees();

// Test: Adding New Employees
addEmployee(103, "Kamal", 45000, "QA", 4);
addEmployee(104, "Divya", 25000, "Marketing", 1);

// Test: View Updated Database
viewEmployees();

// Test: Search functionality
searchEmployee(102);

// Test: Bonus Calculations via switch engine
calculateSalaryWithBonus(102, "A"); 
calculateSalaryWithBonus(103, "B");

// Test: Level Assessments via if-else engine
checkExperienceLevel(101); 
checkExperienceLevel(102); 
checkExperienceLevel(104); 

// Test: Deleting an entry
deleteEmployee(101);
viewEmployees();