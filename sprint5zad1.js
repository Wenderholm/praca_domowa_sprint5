// ---------------------------------ZADANIE 1 -----------------------------------------------
// - Pobierz trzy ostatnie trzy litery imienia, odwróć ich kolejność i zapisz wynik
// - Weź pierwsze trzy litery nazwiska, zamień miejscami pierwszą i trzecią literę, i dodaj to do wyniku z punktu a).
// - Sformatuj połączony wynik tak, aby pseudonim zaczynał się od wielkiej litery, a reszta liter była mała.
// - Dodaj ten pseudonim jako nową właściwość do obiektu osoby.
// - Jeśli firstName lub lastName ma mniej niż trzy znaki (pomiń znaki białe) lub nie jest typu string,
// nie dodawaj właściwości pseudonimu dla tej osoby.

const arr = [
  { firstName: false, lastName: 2 },
  { firstName: "Roman", lastName: "Kowalski" },
  { firstName: "Halina", lastName: "Malina" },
  { firstName: "B", lastName: "22" },
  { firstName: "Jan", lastName: "Nowak" },
  { firstName: "Kamil", lastName: null },
];

function addNickName(arr) {
  arr.forEach((person) => {
    const firstName = person.firstName;
    const lastName = person.lastName;

    // Sprawdzenie warunków dla firstName i lastName
    if (
      typeof firstName === "string" &&
      typeof lastName === "string" &&
      firstName.trim().length >= 3 &&
      lastName.trim().length >= 3
    ) {
      // - Pobierz trzy ostatnie trzy litery imienia, odwróć ich kolejność i zapisz wynik
      let fn3 = firstName.trim().slice(-3).split("").reverse().join("");

      // - Weź pierwsze trzy litery nazwiska, zamień miejscami pierwszą i trzecią literę, i dodaj to do wyniku z punktu a).
      let ln3 = lastName.trim().slice(0, 3).split("");
      // 1 sposob
      // let temp = ln3[0];
      // ln3[0] = ln3[2];
      // ln3[2] = temp;
      // 2 sposob
      [ln3[0], ln3[2]] = [ln3[2], ln3[0]];
      let firstThree = ln3.join("");

      // - Sformatuj połączony wynik tak, aby pseudonim zaczynał się od wielkiej litery, a reszta liter była mała.
      let nickname = (fn3 + firstThree).toLowerCase();
      nickname = nickname.charAt(0).toUpperCase() + nickname.slice(1);

      // - Dodaj ten pseudonim jako nową właściwość do obiektu osoby.
      person.nickname = nickname;
    }
  });
  return arr;
}

console.log(addNickName(arr));

//--------------------------ZADANIE 2 -----------------------------------------------
// Stwórz funkcję, która przetworzy tablicę osób z pierwszego zadania (Należy wykorzystać wynik wywołania funkcji z pierwszego zadania),
// zwracając tylko osoby, które mają przypisany pseudonim oraz dodając nowe pole age do każdej osoby.
// **Wytyczne:**
// - Filtruj tablicę, aby zawierała tylko osoby z pseudonimem.
// - Oblicz liczbę liter w imieniu i nazwisku każdej osoby.
// - Jeśli suma liter jest parzysta, przypisz ją jako age. Jeśli nieparzysta, age oblicz jako sumę liter w kluczach firstName ,
// lastName i nickname pobieranych dynamicznie podzieloną przez indeks osoby w tablicy ( jeżeli index wynosi 0 zastąp go 1 )
// - Dodaj pole age do każdego obiektu osoby.
// - Użyj odpowiedniej metody do wyciagnięcia kluczy z obiektu oraz reduce w notacji łańcuchowej do zliczenia liter w kluczach.
// - Zadbaj o to by wiek był zaokrąglony w górę (odszukaj potrzebnej informacji w internecie).

function processPerson(arr) {
  return arr
    .filter((person) => "nickname" in person)
    .map((person, index) => {
      let firstNameLength = person.firstName.trim().length;
      let lastNameLength = person.lastName.trim().length;
      let allNameLetter = firstNameLength + lastNameLength;
      let age;
      if (allNameLetter % 2 === 0) {
        age = allNameLetter;
      } else {
        const keys = ["firstName", "lastName", "nickname"];
        const keysLength = Object.keys(person)
          .filter((key) => keys.includes(key))
          .reduce((sum, key) => sum + key.length, 0);

        age = Math.ceil(keysLength / (index === 0 ? 1 : index)); // nieparzysta – suma liter w nazwach kluczy / index
      }
      return { ...person, age };
    });
}
const arrWithNicknames = processPerson(addNickName(arr));
console.log(processPerson(arr));

//-------------------------------ZADANIE 3 --------------------------------
function mostCommonLetter(people) {
  return people.map((person) => {
    // Pobierz teksty do analizy
    const fields = [person.firstName, person.lastName, person.nickname]
      .filter((val) => typeof val === "string")
      .join("")
      .toLowerCase();

    // Zliczanie wystąpień liter
    const counts = {};
    for (const char of fields) {
      counts[char] = (counts[char] || 0) + 1;
    }

    // Znajdź maksymalną liczbę wystąpień
    let maxCount = 0;
    for (const count of Object.values(counts)) {
      if (count > maxCount) {
        maxCount = count;
      }
    }

    // Zbierz litery z maksymalną liczbą wystąpień
    const maxLetters = Object.keys(counts)
      .filter((letter) => counts[letter] === maxCount)
      .sort();

    // Wybierz literę alfabetycznie pierwszą
    const letter = maxLetters[0] || null;

    // Zbuduj nowy obiekt osoby z nowym polem
    return {
      firstName: person.firstName,
      lastName: person.lastName,
      nickname: person.nickname,
      mostCommonLetter: letter ? { [letter]: maxCount } : null,
    };
  });
}
// console.log(mostCommonLetter(arrWithNicknames));
