// ================================
// Analytics & Reporting
// ================================

let procurementRecords = [
  { id: 1, dealerName: "James", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date() },
  { id: 2, dealerName: "Sarah", produceType: "Maize", tonnageInKgs: 900, costInUgx: 4200000, procurementDate: new Date() },
  { id: 3, dealerName: "James", produceType: "G-nuts", tonnageInKgs: 1500, costInUgx: 10800000, procurementDate: new Date() },
  { id: 4, dealerName: "Paul", produceType: "Soybeans", tonnageInKgs: 1100, costInUgx: 6380000, procurementDate: new Date() },
  { id: 5, dealerName: "Anna", produceType: "Cow peas", tonnageInKgs: 2000, costInUgx: 12000000, procurementDate: new Date() },
  { id: 6, dealerName: "Sarah", produceType: "Beans", tonnageInKgs: 1300, costInUgx: 7150000, procurementDate: new Date() }
];

// map
let withCostPerKg = procurementRecords.map(r => ({
  ...r,
  costPerKg: r.costInUgx / r.tonnageInKgs
}));

// filter
let qualified = procurementRecords.filter(r => r.tonnageInKgs >= 1000);
console.log(qualified, qualified.length);

// reduce
let totals = procurementRecords.reduce(
  (acc, r) => {
    acc.tonnage += r.tonnageInKgs;
    acc.cost += r.costInUgx;
    return acc;
  },
  { tonnage: 0, cost: 0 }
);

console.log(`Total Tonnage: ${totals.tonnage}`);
console.log(`Total Cost: ${totals.cost}`);

// Set
function getUniqueDealers(records) {
  return [...new Set(records.map(r => r.dealerName))];
}

console.log(getUniqueDealers(procurementRecords));

// Authorization Set
let authorizedRoles = new Set(["Manager", "Director"]);

function isAuthorizedForProcurement(role) {
  return authorizedRoles.has(role);
}

// Map
let kglPriceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

function calculateSaleTotal(produceName, tonnageInKgs) {
  if (!kglPriceList.has(produceName)) return "Price not found";
  return kglPriceList.get(produceName) * tonnageInKgs;
}

// Iterate Map
let prices = [];
for (let [produce, price] of kglPriceList) {
  console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
  prices.push(price);
}

console.log(`Highest Price: ${Math.max(...prices)}`);
