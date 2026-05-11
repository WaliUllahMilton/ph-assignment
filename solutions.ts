// problem 1:

const filterEvenNumbers = (arr: number[]): number[] => {
  return arr.filter((i: number) => i % 2 === 0 && i);
};

// problem 2:
const reverseString = (str: string): string | void => {
  if (typeof str !== "string" || !str) return;
  return str.split("").reverse().join("");
};

// problem 3:

type StringOrNumber = string | number;

function checkType(input: StringOrNumber) {
  if (typeof input === "string") return "String";
  if (typeof input === "number") return "Number";
}

// problem 4:
const user = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T, K extends keyof T>(obj: T, key: K) => {
  return obj[key];
};

// problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

function toggleReadStatus(book: Book) {
  return { ...book, isRead: true };
}

// Problem 6:

class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
}
class Student extends Person {
  constructor(
    name: string,
    age: number,
    public grade: string,
  ) {
    super(name, age);
  }
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}
const student = new Student("Alice", 20, "A");
student.getDetails();

function getIntersection(arr1: number[], arr2: number[]) {
  let result: number[] = [];
  for (const i of arr1) {
    if (arr2.includes(i) && !result.includes(i)) {
      result.push(i);
    }
  }
  return result;
}
