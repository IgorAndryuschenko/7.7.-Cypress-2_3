Cypress.Commands.add('createUser', (firstName, surName) => {
  return cy.request({
    method: "POST",
    url: "/users",
    body: {
      firstName,
      surName,
    },
  });
});

Cypress.Commands.add('deleteUser', (userId) => {
  return cy.request({
    method: "DELETE",
    url: `/users/${userId}`,
    failOnStatusCode: false,
  });
});
