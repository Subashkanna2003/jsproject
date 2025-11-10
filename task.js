// 1. Reverse a String
function reverseStringTask() {
  const str = document.getElementById("reverseInput").value;
  const reversed = str.split("").reverse().join("");
  document.getElementById("reverseOutput").textContent = "Reversed: " + reversed;
}

// 2. Check Prime Number
function checkPrimeTask() {
  const num = parseInt(document.getElementById("primeInput").value);
  if (isNaN(num)) return alert("Please enter a number!");
  let isPrime = num > 1;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
  document.getElementById("primeOutput").textContent = isPrime
    ? `${num} is a Prime Number`
    : `${num} is not a Prime Number`;
}

// 3. Remove Duplicates
function removeDuplicatesTask() {
  const input = document.getElementById("duplicateInput").value;
  const arr = input.split(",").map(x => x.trim());
  const unique = [...new Set(arr)];
  document.getElementById("duplicateOutput").textContent = "Unique: " + unique.join(", ");
}

// 4. Count Occurrences
function countOccurrencesTask() {
  const input = document.getElementById("countInput").value;
  const arr = input.split(",").map(x => x.trim());
  const count = {};
  arr.forEach(item => count[item] = (count[item] || 0) + 1);
  document.getElementById("countOutput").textContent = JSON.stringify(count);
}

// 5. Check Palindrome
function checkPalindromeTask() {
  const str = document.getElementById("palindromeInput").value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const isPalindrome = str === str.split("").reverse().join("");
  document.getElementById("palindromeOutput").textContent = isPalindrome
    ? "✅ It’s a Palindrome!"
    : "❌ Not a Palindrome.";
}