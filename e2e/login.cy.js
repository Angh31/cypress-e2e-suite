describe('Flujo completo de compra - Swag Labs', () => {

  // --- PRUEBA 1: Login válido ---
  it('Login con credenciales válidas', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.wait(1000) // Espera para ver la página cargada
    cy.get('[data-test="username"]').type('standard_user', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="password"]').type('secret_sauce', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="login-button"]').click()
    cy.wait(1000) // Espera para ver la redirección
    cy.url().should('include', '/inventory.html')
  })

  // --- PRUEBA 2: Login inválido ---
  it('Login con credenciales inválidas muestra error', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.wait(1000)
    cy.get('[data-test="username"]').type('usuario_invalido', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="password"]').type('password_mal', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="login-button"]').click()
    cy.wait(1000) // Esperar que aparezca el error
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match')
    cy.wait(1000) // Pausa final para leer el error
  })

  // --- PRUEBA 3: Flujo completo de compra (válido) ---
  it('Compra exitosa - agregar 2 productos, checkout y confirmación', () => {
    // Login
    cy.visit('https://www.saucedemo.com/')
    cy.wait(1000)
    cy.get('[data-test="username"]').type('standard_user', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="password"]').type('secret_sauce', { delay: 100 })
    cy.wait(500)
    cy.get('[data-test="login-button"]').click()
    cy.wait(1500) // Esperar que cargue el inventario

    // Agregar dos productos diferentes
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.wait(800) // Ver el botón cambiar y el contador
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.wait(800)

    // Verificar que el carrito tiene 2 items
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2')
    cy.wait(800)

    // Ir al carrito
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.wait(1000)
    cy.url().should('include', '/cart.html')

    // Checkout
    cy.get('[data-test="checkout"]').click()
    cy.wait(1000)

    // Completar formulario
    cy.get('[data-test="firstName"]').type('Juan', { delay: 80 })
    cy.wait(500)
    cy.get('[data-test="lastName"]').type('Perez', { delay: 80 })
    cy.wait(500)
    cy.get('[data-test="postalCode"]').type('28001', { delay: 80 })
    cy.wait(500)
    cy.get('[data-test="continue"]').click()
    cy.wait(1000)

    // Finalizar compra
    cy.get('[data-test="finish"]').click()
    cy.wait(1500)

    // Verificar mensaje de éxito
    cy.get('[data-test="complete-header"]')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!')
    cy.wait(2000) // Pausa final para que el mensaje se lea bien
  })
})