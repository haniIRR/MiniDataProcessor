const worker = new Worker("worker.js");

var generateUsers = document.getElementById("generateUsers");

generateUsers.addEventListener("click", GenerateUser);
let users = [];
let userGen;
function GenerateUser() {
  worker.postMessage("create");
}
worker.onmessage = function (m) {
  users = m.data;
  CreateTableUsers();

  userGen = userGenerator(users);
};
function CreateTableUsers() {
  var fragmen = document.createDocumentFragment();

  var usersTable = document.getElementById("usersTable");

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
    if (!userGen) return;

    const result = userGen.next();

    if (!result.done) {
      const data = result.value;

      d.innerHTML = `${data.name} ${data.score} ${data.status}`;
    }
  }, 500);

  //   setInterval(() => {
  //     const result = a.next();

  //     if (!result.done) {
  //       const data = result.value;

  //       d.innerHTML = `${data.name} ${data.score} ${data.status}`;
  //     }
  //     // var data = a.next().value;
  //     // d.innerHTML = `${data.name} ${data.score}  ${data.status}`;
  //   }, 500);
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
