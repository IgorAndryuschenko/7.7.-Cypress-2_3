const users = require("../fixtures/users.json");

describe("Users API", () => {
  let createdUserIds;

  beforeEach(() => {
    createdUserIds = [];
  });

  afterEach(() => {
    createdUserIds.forEach((userId) => {
      cy.deleteUser(userId);
    });
  });

  it("Creates a new user", () => {
    const user = users.newUser;

    cy.createUser(user.firstName, user.surName).then((response) => {
      createdUserIds.push(response.body.id);

      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("id");
      expect(response.body.id).to.be.a("number");
      expect(response.body.firstName).to.eq(user.firstName);
      expect(response.body.surName).to.eq(user.surName);
    });
  });

  it("Edits a user", () => {
    const user = users.userToEdit;
    const updatedUser = users.updatedUser;

    cy.createUser(user.firstName, user.surName)
      .then((response) => {
        createdUserIds.push(response.body.id);

        cy.log(JSON.stringify(response.body));
        expect(response.status).to.eq(200);
        const userId = response.body.id;
        return cy.request({
          method: "PUT",
          url: `/users/${userId}`,
          qs: updatedUser,
        });
      })
      .then((response) => {
        cy.log(JSON.stringify(response.body));
        expect(response.status).to.eq(200);
        expect(response.body.firstName).to.eq(updatedUser.firstName);
        expect(response.body.surName).to.eq(updatedUser.surName);
      });
  });

  it("Deletes a user", () => {
    const user = users.userToDelete;

    cy.createUser(user.firstName, user.surName)
      .then((response) => {
        createdUserIds.push(response.body.id);

        cy.log(JSON.stringify(response.body));
        expect(response.status).to.eq(200);
        const userId = response.body.id;
        return cy.deleteUser(userId).then((deleteResponse) => {
          expect(deleteResponse.status).to.eq(200);
          return userId;
        });
      })
      .then((userId) => {
        return cy.request({
          method: "GET",
          url: `/users/${userId}`,
          failOnStatusCode: false,
        });
      })
      .then((response) => {
        expect(response.status).to.eq(400);
      });
  });
});
