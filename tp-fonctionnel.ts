// tp-fonctionnel.ts

// -----------------------------------------------------------------------------
// PARTIE 1 — Fonctions pures et effets de bord
// -----------------------------------------------------------------------------

let counter = 0;

// Fonction pure : ne dépend que de ses paramètres, pas d'état externe
function add(a: number, b: number): number {
  // Réponse : add est prévisible car
  // - elle ne lit ni ne modifie aucune variable globale
  // - pour les mêmes arguments (a, b), elle renvoie toujours le même résultat
  // - elle n’a aucun effet de bord
  return a + b;
}

// Fonction impure : dépend d'une variable globale (counter)
function increment(): number {
  // Réponse : increment n’est pas prévisible car
  // - elle dépend de la valeur actuelle de la variable globale counter
  // - son résultat change selon le nombre d’appels précédents
  // - elle modifie counter (effet de bord)
  counter++;
  return counter;
}

// Tests partie 1
console.log("add(2, 3) =", add(2, 3)); // toujours 5, prévisible
console.log("increment() #1 =", increment()); // dépend de counter
console.log("increment() #2 =", increment());
console.log("increment() #3 =", increment());

// -----------------------------------------------------------------------------
// PARTIE 2 — Immutabilité
// -----------------------------------------------------------------------------

type Student = { name: string; grade: number };

const student: Student = { name: "Léo", grade: 14 };

// Fonction qui NE MODIFIE PAS l'objet d'origine (immutabilité)
function updateGrade(student: Student, newGrade: number): Student {
  // On retourne un NOUVEL objet avec la nouvelle note
  // Réponse implicite : on ne mute pas l'objet d'origine, on en crée une copie
  return {
    ...student,
    grade: newGrade,
  };
}

// Tests partie 2
const updatedStudent = updateGrade(student, 18);
console.log("Étudiant original :", student);        // grade = 14
console.log("Étudiant mis à jour :", updatedStudent); // grade = 18

// -----------------------------------------------------------------------------
// PARTIE 3 — Fonctions d’ordre supérieur
// -----------------------------------------------------------------------------

// applyNTimes applique f à x, n fois
function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  // Réponse implicite : on utilise ici une boucle for pour appliquer f n fois
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

// Version récursive (optionnelle)
function applyNTimesRec(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  if (n <= 0) return x;
  return applyNTimesRec(f, n - 1, f(x));
}

const double = (x: number) => x * 2;

// Tests partie 3
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1)); // 8
console.log("applyNTimesRec(double, 3, 1) =", applyNTimesRec(double, 3, 1)); // 8

// -----------------------------------------------------------------------------
// PARTIE 4 — map, filter, reduce
// -----------------------------------------------------------------------------

const numbers = [1, 2, 3, 4, 5, 6];

// Exercice 4.1 — Filtrer pairs, les *2, puis somme en une ligne
const result4_1 = numbers
  .filter(n => n % 2 === 0)        // 1. Garde les nombres pairs : [2, 4, 6]
  .map(n => n * 2)                 // 2. Multiplie par 2 : [4, 8, 12]
  .reduce((acc, n) => acc + n, 0); // 3. Somme : 4 + 8 + 12 = 24

// Réponse attendue : 24
console.log("Résultat Exercice 4.1 =", result4_1);

// Exercice 4.2 — somme, moyenne, produit (fonctions pures, sans for)

// Fonction somme
function sum(values: number[]): number {
  // Réponse : utilisation de reduce pour additionner tous les éléments
  return values.reduce((acc, n) => acc + n, 0);
}

// Fonction moyenne utilisant sum
function average(values: number[]): number {
  // Réponse : moyenne = somme / nombre d’éléments
  if (values.length === 0) return 0;
  return sum(values) / values.length;
}

// Fonction produit
function product(values: number[]): number {
  // Réponse : on utilise reduce pour multiplier tous les éléments
  return values.reduce((acc, n) => acc * n, 1);
}

// Tests partie 4.2
console.log("Somme =", sum(numbers));          // 21
console.log("Moyenne =", average(numbers));    // 3.5
console.log("Produit =", product(numbers));    // 720

// -----------------------------------------------------------------------------
// PARTIE 5 — Autres fonctions de liste
// -----------------------------------------------------------------------------

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// Exercice 5.1 — find : premier utilisateur majeur
const firstAdult = users.find(u => u.age >= 18);
// Réponse : find retourne le PREMIER élément qui vérifie la condition
console.log("Premier utilisateur majeur :", firstAdult);

// Exercice 5.2 — some / every
// some : au moins un élément vérifie la condition
const hasMinor = users.some(u => u.age < 18);
// every : tous les éléments vérifient la condition
const allOver10 = users.every(u => u.age > 10);

// Réponses :
// - hasMinor = true car Bob (15) et Diana (17) sont mineurs
// - allOver10 = true car tous ont plus de 10 ans
console.log("Au moins un mineur :", hasMinor);
console.log("Tous > 10 ans :", allOver10);

// Exercice 5.3 — includes
const names = users.map(u => u.name);
// Réponse : includes vérifie si un élément précis est présent dans le tableau
console.log("Contient 'Alice' :", names.includes("Alice")); // true
console.log("Contient 'Eve'   :", names.includes("Eve"));   // false

// Exercice 5.4 — flatMap : liste de tous les hobbies

const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

// flatMap applique map puis “aplatit” d’un niveau
const allHobbies = usersWithHobbies.flatMap(u => u.hobbies);
// Réponse : on obtient un tableau simple de hobbies, sans tableaux imbriqués
console.log("Tous les hobbies :", allHobbies);

// Exercice 5.5 — sort et slice sans modifier la liste d’origine

// On copie le tableau avec le spread operator pour ne PAS muter `users`
const usersSortedByAge = [...users].sort((a, b) => a.age - b.age);
// slice(0, 2) pour récupérer les 2 plus jeunes
const twoYoungest = usersSortedByAge.slice(0, 2);

// Réponses :
// - sort trie les utilisateurs par âge croissant
// - slice permet de sélectionner les 2 premiers (les plus jeunes)
console.log("Users originaux :", users);
console.log("Users triés par âge :", usersSortedByAge);
console.log("2 plus jeunes :", twoYoungest);

// -----------------------------------------------------------------------------
// PARTIE BONUS — Cas concret
// -----------------------------------------------------------------------------

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1. Récupérer les adultes français
const frenchAdults = data.filter(
  u => u.country === "France" && u.age >= 18
);
// Réponse : filter garde uniquement les utilisateurs
// - dont le pays est "France"
// - et dont l'âge est >= 18

// 2. Extraire leurs noms
const frenchAdultNames = frenchAdults.map(u => u.name);
// Réponse : map transforme la liste d’objets en liste de noms

// 3. Les trier par âge décroissant
const frenchAdultsSortedByAgeDesc = [...frenchAdults].sort(
  (a, b) => b.age - a.age
);
// Réponse : sort avec (b.age - a.age) trie du plus âgé au plus jeune

// 4. Calculer la moyenne d’âge
const averageAgeFrenchAdults =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) /
  (frenchAdults.length || 1);
// Réponse : on somme les âges des adultes français, puis on divise par leur nombre

// Tests partie bonus
console.log("Adultes français :", frenchAdults);
console.log("Noms des adultes français :", frenchAdultNames);
console.log("Adultes FR triés âge décroissant :", frenchAdultsSortedByAgeDesc);
console.log("Moyenne d'âge des adultes FR :", averageAgeFrenchAdults);
