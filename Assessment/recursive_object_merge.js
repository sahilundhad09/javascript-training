function mergeDeep(a, b) {
  for (let key in b) {
    if (!(key in a)) {
       Object.assign(a, b[key]);
    }
    if (key in a && typeof a[key] == "object" && typeof b[key] == "object") {
       mergeDeep(a[key], b[key]); // Recursive Merge
    }
    else {
       a[key] = b[key];
    }
  }
}

// sample objects

let a = {
  name: "sahil",
  size: {
    x: 20,
    y: 10,
  },
};

let b = {
  name: "xyz",
  size: {
    z: 20,
  },
  age: 20,
};

mergeDeep(a, b);

console.log(a);  // { name: 'xyz', size: { x: 20, y: 10, z: 20 }, age: 20 }
