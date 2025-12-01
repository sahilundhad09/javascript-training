function sanitize(obj) {
  let removedKeys = 0;

  for (let prop in obj) {
    if (obj[prop] === "" || obj[prop] === null || obj[prop] === undefined) {
      delete obj[prop];
      removedKeys++;
    }
  }

  return removedKeys;
}

var user1 = {
  name: "sahil",
  surname: "",
  age: 21,
  city: null,
};

let rm_user1 = sanitize(user1);
console.log(rm_user1); // 2
console.log(user1);  // {name: "sahil",age: 21}
