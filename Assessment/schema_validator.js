function validate(data, schema) {
     const errors = [];

    if (data.hasOwnProperty("name") && data.name != "") {
        if (!(typeof data.name == schema.name.type)) {
        errors.push("type of name is not correct");
        }

        if (data.name.length < schema.name.minLength) {
        errors.push("length of name is smaller");
        }
    }
    else {
        errors.push("name is required");
    }


    if (data.hasOwnProperty("age")) {
         if (!(typeof data.age == schema.age.type)) {
            errors.push("type of age is not correct");
        }

        if (data.age < schema.age.min || data.age > schema.age.max) {
            errors.push("age is not in the range");
        }
  }

    if (data.hasOwnProperty("active") && data.active == true) {
        if (!(typeof data.active == schema.active.type)) {
        errors.push("type of active is not correct");
        }
   }
    else {
        errors.push("active is required");
   }

  if (data.hasOwnProperty("address")) {
    if (!(typeof data.address == schema.address.type)) {
      errors.push("type of address is not correct");
    }

    if (data.address.hasOwnProperty("city") && data.address.city != "") {
      if (!(typeof data.address.city == schema.address.schema.city.type)) {
        errors.push("type of city is not correct");
      }
    }
     else {
      errors.push("city is required");
    }

    if (data.address.hasOwnProperty("pin")) {
      if (!(typeof data.address.pin == schema.address.schema.pin.type)) {
        errors.push("type of pin is not correct");
      }
    }
  } 
  else {
    errors.push("address is required");
  }

  return errors;
}

const schema = {
  name: { type: "string", required: true, minLength: 2 },
  age: { type: "number", min: 0, max: 120 },
  active: { type: "boolean", required: true },
  address: {
    type: "object",
    schema: {
      city: { type: "string", required: true },
      pin: { type: "string" },
    },
  },
};


// validation fails for this case
const data = {
  name: "sahil undhad",
  age: 20,
  active: true,
  address: {
    city: "",
    pin: "12345",
  },
};

// validation successful for this case 

// const data = {
//   name: "sahil undhad",
//   age: 20,
//   active: true,
//   address: {
//     city: "rajkot",
//     pin: "12345",
//   },
// };

let totalErrors = validate(data, schema);

if (totalErrors.length > 0) {
  console.log("validation fails");
  console.log(totalErrors);
} else {
  console.log("validation successfull!");
}
