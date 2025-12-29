# KGL JavaScript Coursework Assignment

This repository contains JavaScript coursework for the **Karibu Groceries LTD (KGL)** systems.  
Each coursework is organized into its own folder, following best practices for structure and readability.

The assignments demonstrate JavaScript concepts including Variables, Data Types, Strings, Booleans, Operators, Conditionals and Arrays.


## Coursework 1: KGL Data Validation System

**Folder:** `coursework-1`  
**File:** `kgl_validation.js`

### Focus Areas
- Variables and data types
- Type checking using `typeof`
- String manipulation
- Conditional logic
- Business rule validation
- Arrays and array methods

### Description
This coursework simulates data validation at Karibu Groceries LTD. It includes:
- Declaring variables using `let` and `const` with appropriate justification
- Cleaning and validating dealer names
- Enforcing procurement business rules based on user roles, tonnage, and cost
- Managing produce lists using arrays

### Key Concepts Demonstrated
- `typeof`
- `.trim()`, `.split()`, `.map()`
- `if...else` statements
- Logical operators (`&&`)
- Array methods: `push`, `shift`, `includes`, `concat`


## Coursework 2: KGL Inventory Processing System

**Folder:** `coursework-2`  
**File:** `kgl_functions.js`

### Focus Areas
- Functions and arrow functions
- Objects and object manipulation
- Loops (`for`, `for...of`, `for...in`)
- Switch statements
- Date object

### Description
This coursework models inventory and sales processing logic. It includes:
- Calculating procurement costs with validation
- Validating buyer names
- Role-based authorization using a switch statement
- Creating and modifying sales record objects
- Processing weekly procurement data
- Counting credit sales
- Detecting out-of-stock inventory items

### Key Concepts Demonstrated
- Function declarations and arrow functions
- Object creation and mutation
- `Math.random()`
- Loop control statements (`break`, `continue`)
- `Object.keys()`
- `new Date()`

## Coursework 3: KGL Analytics and Reporting System

**Folder:** `coursework-3`  
**File:** `kgl_analytics.js`

### Focus Areas
- Higher-order array functions
- Data aggregation
- Sets and Maps

### Description
This coursework focuses on analytics and reporting for procurement and sales data. It includes:
- Transforming procurement records using `.map()`
- Filtering records that meet minimum tonnage requirements
- Calculating totals using `.reduce()`
- Extracting unique dealer names using a `Set`
- Managing role authorization with Sets
- Managing produce pricing using a `Map`
- Calculating sale totals dynamically from price lists

### Key Concepts Demonstrated
- `.map()`, `.filter()`, `.reduce()`
- `Set` for unique data
- `Map` for key-value price management
- Spread operator (`...`)
- Iterating over Maps

## How to Run the Files

Ensure you have **Node.js installed**, then run any coursework file using:

```bash
node coursework-1/kgl_validation.js
node coursework-2/kgl_functions.js
node coursework-3/kgl_analytics.js
