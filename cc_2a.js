// Coding Challenge 2a

// Code goes here

let productName = "Converse Sneakers";
let costPerUnit = 18.00;
let basePrice = 70.00;
let discountRate = 0.10;
let salesTaxRate = 0.08;
let fixedMonthlyCosts = 1500;

let discountedPrice = basePrice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts/profitPerUnit);
let isProfitablePerUnit = profitPerUnit>0;

console.log(productName);
console.log(discountedPrice);
console.log(finalPriceWithTax.toFixed(2));
console.log(profitPerUnit.toFixed(2));
console.log(breakEvenUnits);
console.log(isProfitablePerUnit);
