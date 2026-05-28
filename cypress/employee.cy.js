describe('Employee Management System', () => {

    // =========================================
    // LOAD EMPLOYEE PAGE
    // =========================================
    it('Loads the employee page successfully', () => {

        cy.visit('http://localhost:3000/employees');

        cy.contains('Employee Management System');

    });


    // =========================================
    // ADD EMPLOYEE
    // =========================================
    it('Adds a new employee', () => {

        cy.visit('http://localhost:3000/employees/add');

        cy.get('input[name="name"]')
            .type('John Doe');

        cy.get('input[name="email"]')
            .type('john@example.com');

        cy.get('input[name="department"]')
            .type('IT');

        cy.get('input[name="salary"]')
            .type('50000');

        cy.get('button[type="submit"]')
            .click();

        cy.contains('John Doe');

    });


    // =========================================
    // EDIT EMPLOYEE
    // =========================================
    it('Edits an existing employee', () => {

        cy.visit('http://localhost:3000/employees');

        cy.contains('Edit')
            .first()
            .click();

        cy.get('input[name="name"]')
            .clear()
            .type('John Updated');

        cy.get('button[type="submit"]')
            .click();

        cy.contains('John Updated');

    });


    // =========================================
    // DELETE EMPLOYEE
    // =========================================
    it('Deletes an employee', () => {

        cy.visit('http://localhost:3000/employees');

        cy.on('window:confirm', () => true);

        cy.contains('Delete')
            .first()
            .click();

    });


    // =========================================
    // CHECK EMPTY EMPLOYEE LIST
    // =========================================
    it('Displays message if no employees exist', () => {

        cy.visit('http://localhost:3000/employees');

        cy.get('body').then(($body) => {

            if ($body.text().includes('No employees found')) {

                cy.contains('No employees found');

            }

        });

    });


    // =========================================
    // INVALID ROUTE TEST
    // =========================================
    it('Shows 404 page for invalid route', () => {

        cy.visit(
            'http://localhost:3000/invalid-page',
            {
                failOnStatusCode: false
            }
        );

        cy.contains('Page Not Found');

    });

});