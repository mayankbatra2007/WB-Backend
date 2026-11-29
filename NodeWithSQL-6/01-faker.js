// What is Faker?
// Faker is an npm package that generates fake data such as:
// - Names
// - Emails
// - Usernames
// - Addresses
// - Phone numbers
// We use Faker when we need dummy data for testing a database.

// npm install @faker-js/faker

const { faker } = require("@faker-js/faker");

let getRandomUser = () => {
    return {
        id: faker.string.uuid(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        password: faker.internet.password()
    };
};

console.log(getRandomUser());