// ================================
// Functions & Objects
// ================================

// Calculate procurement cost
function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

// Arrow function
const validateBuyerName = buyerName =>
  buyerName && buyerName.length >= 2;

// Authorization check
function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}

// Sales record generator
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(Math.random() * 9000) + 1000,
    produceName,
    tonnageInKgs: tonnage,
    buyerName,
    amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

// Test object
let sale = createSalesRecord("Beans", 1200, "James", 6000000);

sale.branch = "Maganjo";
sale.isCreditSale = true;
sale["dueDate"] = new Date("2025-01-30");

console.log(Object.keys(sale));

// for...in loop
for (let key in sale) {
  console.log(`Property: ${key}, Value: ${sale[key]}`);
}

// Weekly tonnage
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let total = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
  total += weeklyTonnage[i];
}

let average = total / weeklyTonnage.length;
console.log(`Total: ${total}, Average: ${average}`);

// Credit sales count
let sales = [
  createSalesRecord("Beans", 1000, "A", 500000),
  createSalesRecord("Maize", 1200, "B", 600000),
  createSalesRecord("G-nuts", 800, "C", 300000),
  createSalesRecord("Soybeans", 1500, "D", 750000),
  createSalesRecord("Cow peas", 900, "E", 400000)
];

sales[1].isCreditSale = true;
sales[3].isCreditSale = true;

let creditCount = 0;
for (let sale of sales) {
  if (!sale.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);

// Inventory check
let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}
