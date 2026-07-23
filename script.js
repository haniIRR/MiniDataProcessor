var generateUsers = document.getElementById("generateUsers");

generateUsers.addEventListener("click", GenerateUser);
let users = [];
function GenerateUser() {
  for (let index = 0; index < 1000; index++) {
    var rand = Math.floor(Math.random(0) * 20);
    var obj = {
      id: index,
      name: "name" + index,
      age: 18,
      score: rand,
      department: "Computer Science",
      city: "Tehran",
      status: rand < 10 ? "passed" : "reject",
    };
    users.push(obj);
  }

  CreateTableUsers();
}

var fragmen = document.createDocumentFragment();
function CreateTableUsers(n) {
  var usersTable = document.getElementById("usersTable");
  for (let index = 0; index < n; index++) {
    const element = array[index];
  }
  users.forEach((a) => {
    var row = document.createElement("tr");
    row.innerHTML = `<td>${a.name}</td>
    <td>${a.age}</td>
    <td>${a.score}</td>`;

    fragmen.append(row);
  });

  usersTable.append(fragmen);
}

// window.addEventListener("scroll", () => {
//   if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
//     for (let index = 0; index < 20; index++) {
//       iterator.next(20);
//     }
//   }
// });

window.addEventListener("load", function () {
  GenerateUser();
  var d = document.getElementById("consoleOutput");
  //   const a = iterator(users)[Symbol.iterator]();
  const a = userGenerator(users);
  setInterval(() => {
    const result = a.next();

    if (!result.done) {
      const data = result.value;

      d.innerHTML = `${data.name} ${data.score} ${data.status}`;
    }
    // var data = a.next().value;
    // d.innerHTML = `${data.name} ${data.score}  ${data.status}`;
  }, 500);
});

function* userGenerator(users) {
  for (let user of users) {
    yield user;
  }
}

// function iterator(users) {
//   return {
//     [Symbol.iterator]() {
//       let index = 0;

//       return {
//         next() {
//           if (index < users.length) {
//             return {
//               value: users[index++],
//               done: false,
//             };
//           }

//           return {
//             value: undefined,
//             done: true,
//           };
//         },
//       };
//     },
//   };
// }
