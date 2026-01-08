let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}

function runPart1(): void {
  console.log("=== Partie 1 ===");
  console.log(add(2, 3));
  console.log(increment());
  console.log(increment());
  console.log(increment());
}

type Student = { name: string; grade: number };

const student: Student = { name: "Léo", grade: 14 };

function updateGrade(student: Student, newGrade: number): Student {
  return { ...student, grade: newGrade };
}

function runPart2(): void {
  console.log("=== Partie 2 ===");
  const updated = updateGrade(student, 18);
  console.log(student);
  console.log(updated);
}

function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

function applyNTimesRec(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  if (n <= 0) return x;
  return applyNTimesRec(f, n - 1, f(x));
}

function runPart3(): void {
  console.log("=== Partie 3 ===");
  const double = (x: number) => x * 2;
  console.log(applyNTimes(double, 3, 1));
  console.log(applyNTimesRec(double, 3, 1));
}

const numbers = [1, 2, 3, 4, 5, 6];

function sum(values: number[]): number {
  return values.reduce((acc, n) => acc + n, 0);
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return sum(values) / values.length;
}

function product(values: number[]): number {
  return values.reduce((acc, n) => acc * n, 1);
}

function runPart4(): void {
  console.log("=== Partie 4 ===");
  const result = numbers
    .filter(n => n % 2 === 0)
    .map(n => n * 2)
    .reduce((acc, n) => acc + n, 0);
  console.log(result);
  console.log(sum(numbers));
  console.log(average(numbers));
  console.log(product(numbers));
}

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

function runPart5(): void {
  console.log("=== Partie 5 ===");
  console.log(users.find(u => u.age >= 18));
  console.log(users.some(u => u.age < 18));
  console.log(users.every(u => u.age > 10));
  const names = users.map(u => u.name);
  console.log(names.includes("Alice"));
  console.log(names.includes("Eve"));
  console.log(usersWithHobbies.flatMap(u => u.hobbies));
  const sorted = [...users].sort((a, b) => a.age - b.age);
  console.log(sorted.slice(0, 2));
}

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

function runBonus(): void {
  console.log("=== Bonus ===");
  const frenchAdults = data.filter(
    u => u.country === "France" && u.age >= 18
  );
  console.log(frenchAdults);
  console.log(frenchAdults.map(u => u.name));
  console.log([...frenchAdults].sort((a, b) => b.age - a.age));
  const avg =
    frenchAdults.reduce((acc, u) => acc + u.age, 0) /
    (frenchAdults.length || 1);
  console.log(avg);
}

function main(): void {
  runPart1();
  runPart2();
  runPart3();
  runPart4();
  runPart5();
  runBonus();
}

main();
