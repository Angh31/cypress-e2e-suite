describe('Pruebas de Software - Formulario Oficial Selenium', () => {

    it('Llenado automático completo para Angel CC', () => {
        // 1. Navegación
        cy.visit('https://www.selenium.dev/selenium/web/web-form.html');

        // 2. Datos Personales
        cy.get('#my-text-id').should('be.visible').type('Angel CC', { delay: 50 });
        cy.get('input[name="my-password"]').type('Admin123');
        cy.get('textarea[name="my-textarea"]').type('Prueba de Angel CC para Ingeniería de Software.');

        // 3. Dropdown y Datalist 
        cy.get('select[name="my-select"]').select('Two');
        cy.get('input[name="my-datalist"]').type('New York'); 

        // 4. Checkboxes y Radio Buttons
        cy.get('#my-check-1').check(); 
        cy.get('#my-radio-1').check(); 

        // 5. Otros controles
        cy.get('input[name="my-colors"]').invoke('val', '#0000FF').trigger('change');
        cy.get('input[name="my-date"]').type('2026-03-28'); 

        // 6. Envío del Formulario
        cy.get('button[type="submit"]').click();

        // --- VALIDACIÓN FINAL CORRECTA ---
        
        // Confirmamos que llegamos a la página de éxito
        cy.url().should('include', 'submitted-form.html');
        
        // Confirmamos que el nombre "Angel+CC" viaja en la URL (Query Params)
        cy.url().should('include', 'my-text=Angel+CC');

        // Confirmamos el mensaje de éxito que SÍ está en el HTML
        cy.get('#message').should('have.text', 'Received!');
        
        cy.get('h1.display-6').should('contain.text', 'Form submitted');
    });

});