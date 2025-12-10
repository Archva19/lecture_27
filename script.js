// 1.

const students = [
  { name: "John", grade: 85, attendance: 95 },
  { name: "Jane", grade: 75, attendance: 92 },
  { name: "Mike", grade: 90, attendance: 88 },
];

function arrStudents(objectArrStudents) {
  return objectArrStudents.filter(
    (object) => object.grade > 80 && object.attendance > 90
  );
}

console.log(arrStudents(students));

// 2.

const products = [
  { name: "Apple", price: 2, quantity: 5 },
  { name: "Banana", price: 1, quantity: 10 },
];

function changeMassive(objectArrProducts) {
  const changedMassive = objectArrProducts.map(function (object) {
    object.totalPrice = object.price * object.quantity;
    object.formated_string = `${object.name}: $${object.totalPrice}`;
    return object;
  });
  return changedMassive;
}

console.log(changeMassive(products));

// 3.

const options = document.querySelector("#options");
const result = document.querySelector("#result");

options.addEventListener("change", function (event) {
  result.style.backgroundColor = event.target.value;
});

// 4.

const ex4Input = document.querySelector("#ex4Input");
const ex4Btn = document.querySelector("#ex4Btn");
const ex4List = document.querySelector("#ex4List");

ex4Btn.addEventListener("click", function () {
  const listItem = document.createElement("li");
  listItem.textContent = ex4Input.value;
  ex4List.appendChild(listItem);
  ex4Input.value = "";
});

// 5.

const randomColors = document.querySelector("#randomColors");
const ex5Btn = document.querySelector("#ex5Btn");

ex5Btn.addEventListener("click", function () {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  randomColors.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

// 6.

const ex6Para = document.querySelector("#ex6Para");
const ex6Input = document.querySelector("#ex6Input");
const ex6Btn1 = document.querySelector("#ex6Btn1");
const ex6Btn2 = document.querySelector("#ex6Btn2");

let n = 0;

ex6Input.addEventListener("input", function (event) {
  ex6Btn1.addEventListener("click", function () {
    ex6Para.textContent = "";
    n = n + Number(ex6Input.value);
    ex6Para.textContent = n;
  });
  ex6Btn2.addEventListener("click", function () {
    ex6Para.textContent = "";
    n = n - Number(ex6Input.value);
    ex6Para.textContent = n;
  });
});

// 7.

function countSymbol(symbol, string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] === symbol) {
      count++;
    }
  }
  return count;
}

console.log(countSymbol("$", "$Hello$"));

// 8.

function anagram(string1, string2) {
  for (let i = 0; i < string1.length; i++) {
    sort(string1);
    sort(string2);

    return string1 === string2;
  }
}

// 9.

// function oftenElement(arr) {
//   let count = 0;
//   let j = 0;
//   while (j < arr.length) {
//     let checkedElement = j;
//     for (let i = 0; i < arr.length; i++) {
//       if (arr[j] === arr[i]) {
//         count++;
//       }
//     }
//   }
// }

// 10.

// function (arr, target){

// }

// 11.

function removeVowels(string) {
  string = string.toLowerCase();
  let newWord = "";
  for (let i = 0; i < string.length; i++) {
    if (
      string[i] !== "a" &&
      string[i] !== "e" &&
      string[i] !== "i" &&
      string[i] !== "o" &&
      string[i] !== "u"
    ) {
      newWord = newWord + string[i];
    }
  }
  return newWord;
}

// 12.

function substractMaxMin(arr) {
  function findMax(arr) {
    let max = arr[i];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > max) {
        max = arr[i];
      }
    }
    return max;
  }
  function findMin(arr) {
    let min = arr[i];
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] < min) {
        min = arr[i];
      }
    }
    return min;
  }
  return findMax(arr) - findMin(arr);
}

// 13.

const container = document.querySelector("#container");

async function fetchPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  posts.forEach((post) => {
    const title = document.createElement("p");
    title.textContent = post.title;
    container.appendChild(title);
  });
}

fetchPosts();

// 14.

async function fetchPostsComments() {
  const [posts, comments] = await Promise.all([
    fetch("https://jsonplaceholder.typicode.com/posts"),
    fetch("https://jsonplaceholder.typicode.com/comments"),
  ]);
  const [postsjson, commentsjson] = await Promise.all([
    posts.json(),
    comments.json(),
  ]);
}

// 15.

// 16.

const container16 = document.querySelector("#container16");

async function fetchpostwithId(id) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  posts
    .filter((post) => post.id === id)
    .forEach((post) => {
      const title = document.createElement("p");
      title.textContent = `Title: ${post.title}`;
      container16.appendChild(title);
    });
}

fetchTodo();

// 17.

const container17 = document.querySelector("#container17");
const input17 = document.querySelector("#input17");

async function fetchPostsOnID() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  input17.addEventListener("input", function () {
    const userId = input17.value;
    container17.textContent = "";
    posts
      .filter((post) => post.userId === Number(userId))
      .forEach((post) => {
        const title = document.createElement("p");
        title.textContent = `Title: ${post.title}`;
        container17.appendChild(title);
      });
  });
}

fetchPostsOnID();

// 18.

const container18 = document.querySelector("#container17");

async function fetchTodo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const todos = await response.json();
  todos
    .filter((todo) => todo.completed)
    .forEach((todo) => {
      const title = document.createElement("p");
      title.textContent = `Title: ${post.title}`;
      container18.appendChild(title);
    });
}

fetchTodo();
