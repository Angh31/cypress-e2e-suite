// API Testing con Cypress — cy.request()
// Valida endpoints REST sin necesidad de UI
// @author Angh31

describe('API Tests — JSONPlaceholder', () => {

  // --- GET: obtener un usuario ---
  it('GET /users/1 - retorna usuario con propiedades correctas', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/users/1')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id', 1)
        expect(response.body).to.have.property('name')
        expect(response.body).to.have.property('email')
        expect(response.body.email).to.include('@')
      })
  })

  // --- GET: listar todos los posts ---
  it('GET /posts - retorna array con 100 posts', () => {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.be.an('array')
        expect(response.body).to.have.length(100)
      })
  })

  // --- POST: crear un recurso ---
  it('POST /posts - crea un post y retorna status 201', () => {
    cy.request({
      method: 'POST',
      url: 'https://jsonplaceholder.typicode.com/posts',
      body: {
        title: 'Cypress API Test',
        body: 'Prueba de creación de recurso vía cy.request()',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body).to.have.property('id')
      expect(response.body.title).to.eq('Cypress API Test')
    })
  })

  // --- GET: recurso inexistente ---
  it('GET /posts/9999 - retorna 404 para recurso inexistente', () => {
    cy.request({
      method: 'GET',
      url: 'https://jsonplaceholder.typicode.com/posts/9999',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404)
    })
  })

})