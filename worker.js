self.onmessage = function (m) {
  if (m.data == "create") {
    let users = [];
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
    self.postMessage(users);
  }
};
