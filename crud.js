const Person = require("./models/Person");

// Create and Save One Person(.save)

const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["Pizza", "Burger"],
  });

  person.save((err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Create Many People(.create)

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Find People By Name(.find)

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Find One Person By Favorite Food(.findOne)

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Find Person By ID (.findById)
// ===============================
const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Find, Edit, Then Save(.findById, .push, .save)

const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";

  Person.findById(personId, (err, person) => {
    if (err) return done(err);

    person.favoriteFoods.push(foodToAdd);

    person.save((err, updatedPerson) => {
      if (err) return done(err);

      done(null, updatedPerson);
    });
  });
};

// Find One And Update(.findOneAndUpdate)

const findAndUpdate = (personName, done) => {
  const ageToSet = 20;

  Person.findOneAndUpdate(
    { name: personName },
    { age: ageToSet },
    { new: true },

    (err, data) => {
      if (err) return done(err);

      done(null, data);
    },
  );
};

// Delete One Person By ID(.findByIdAndRemove)

const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Delete Many People Named Mary(.remove)

const removeManyPeople = (done) => {
  Person.remove({ name: "Mary" }, (err, data) => {
    if (err) return done(err);

    done(null, data);
  });
};

// Chain Search Query Helpers

const queryChain = (done) => {
  const foodToSearch = "burrito";

  Person.find({ favoriteFoods: foodToSearch })

    .sort({ name: 1 })

    .limit(2)

    .select("-age")

    .exec((err, data) => {
      if (err) return done(err);

      done(null, data);
    });
};
