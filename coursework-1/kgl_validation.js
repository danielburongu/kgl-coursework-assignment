// ================================
// KGL Data Validation System
// ================================

// const used because company name never changes
const companyName = "Karibu Groceries LTD";

// const because minimum tonnage is a fixed business rule
const minimumTonnage = 1000;

// let because operational status may change
let isOperational = true;

// let used since value will be assigned later
let managerName;

// const used to indicate intentional absence of data
const closedBranches = null;

// ================================
// Type Checking
// ================================
console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);

// ================================
// String Manipulation
// ================================
let dealerNameInput = " james BOND ";

// trim whitespace
let trimmedName = dealerNameInput.trim();

// convert to title case
let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// ================================
// Validation Check
// ================================
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}

// ==================================
// Business Rules
// ==================================
let userRole = "Sales Agent";
let procurementTonnage = 1500;
let produceType = "Beans";
let costInUgx = "50000";

if (userRole === "Sales Agent") {
  console.error("Error: Sales agents cannot record produce entries.");
} else if (procurementTonnage < minimumTonnage) {
  console.error("Error: Tonnage below minimum requirement.");
} else if (Number(costInUgx) < 10000) {
  console.error("Error: Cost below allowed minimum.");
} else {
  console.log("Procurement record accepted.");
}

// Logical AND check
if (procurementTonnage >= minimumTonnage && Number(costInUgx) >= 10000) {
  console.log("Procurement record valid");
} else {
  console.log("Procurement record invalid");
}

// ================================
// Arrays
// ================================
let kglProduce = ["Beans", "Grain Maize", "Cow peas", "G-nuts", "Soybeans"];

kglProduce.push("Green Peas");
kglProduce.shift();

console.log(kglProduce.includes("G-nuts"));
console.log(kglProduce, kglProduce.length);

let branch2Produce = ["Maize", "Beans"];
let allProduce = kglProduce.concat(branch2Produce);

console.log(allProduce);
