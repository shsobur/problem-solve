// *JavaScript Problem-Solving Task__

//01.  Reverse a String__

const reversString = (str) => {
  if (typeof str !== "string") {
    return "Invalid input";
  }

  let reversWord = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversWord += str[i];
  }

  return reversWord;
};

//02.  Count Vowels in a String__

const vowels = (value) => {
  if (typeof value !== "string") {
    return "Invalid input";
  }

  const checkList = ["a", "e", "i", "o", "u"];
  let totalVowels = 0;

  for (let letter of value.toLowerCase()) {
    if (checkList.includes(letter)) {
      totalVowels += 1;
    }
  }

  return totalVowels;
};

//03. Check for Palindrome__

const palindrome = (value) => {
  if (typeof value !== "string") {
    return "Invalid input";
  }

  let palindromeWord = "";

  for (let i = value.length - 1; i >= 0; i--) {
    palindromeWord += value[i];
  }

  if (palindromeWord.toLowerCase() === value.toLowerCase()) {
    return true;
  } else {
    return false;
  }
};

// 04. Find the Maximum Number__

const maxNumber = (value) => {
  if (!Array.isArray(value)) {
    return "Invalid input";
  }

  let maxNum = value[0];

  for (let num of value) {
    if (num > maxNum) {
      maxNum = num;
    }
  }

  return maxNum;
};

// 05. Find the Maximum Number__

const removeDuplicates = (value) => {
  if (!Array.isArray(value)) {
    return "Invalid input";
  }

  let newArray = [];

  for (let item of value) {
    if (typeof item !== "string" && !newArray.includes(item)) {
      newArray.push(item);
    }

    if (typeof item === "string") {
      let lowerWord = item.toLowerCase();

      if (!newArray.includes(lowerWord)) {
        newArray.push(lowerWord);
      }
    }
  }

  return newArray;
};

// 06. Sum of All Numbers in an Array__

const sumOfNumbers = (value) => {
  if (!Array.isArray(value)) {
    return "Invalid input";
  }

  let sum = 0;

  for (let num of value) {
    if (typeof num !== "number") {
      return `Invalid input => "${num}" is not a number`;
    }

    sum += num;
  }

  return sum;
};

// 07. Find Even Numbers in an Array__

const evenNumberChecker = (value) => {
  if (!Array.isArray(value)) {
    return "Invalid input";
  }

  let evenNumber = [];

  for (let num of value) {
    if (typeof num !== "number") {
      return `Invalid input => "${num}" is not a number`;
    }

    if (num % 2 === 0) {
      evenNumber.push(num);
    }
  }

  return evenNumber;
};

// 08. Capitalize First Letter of Each Word__

const UpperFirstLetter = (str) => {
  if (typeof str !== "string") {
    return "Invalid input";
  }

  let upperWord = "";

  const firstLetter = str[0].toUpperCase();
  const lastLetter = str.slice(1);

  upperWord = firstLetter + lastLetter;

  return upperWord;
};

// 09. Find the Factorial of a Number__

const factorial = (num) => {
  if (typeof num !== "number") {
    return "Invalid input";
  }

  let factorialNumber = num;

  for (let i = 1; i < num; i++) {
    factorialNumber *= i;
  }

  return factorialNumber;
};

// 10. PingPong Challenge__

const pingPong = () => {
  let result = [];

  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    }

    if (i % 3 === 0) {
      result.push("Ping");
    }

    if (i % 5 === 0) {
      result.push("Pong");
    }

    if (i % 3 !== 0 && i % 5 !== 0) {
      result.push(i);
    }
  }

  return result;
};