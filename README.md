# 🧪 Cypress E2E Suite

Suite de pruebas automatizadas E2E y API Testing construida con Cypress 15. Cubre flujos de autenticación, compra completa y validación de endpoints REST.

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)

---

## Tests incluidos

| Archivo | Sitio | Tipo | Tests |
|---|---|---|---|
| `login.cy.js` | saucedemo.com | E2E | Login válido, login inválido, flujo completo de compra |
| `ingenieriadesoft.cy.js` | selenium.dev | E2E | Llenado de formulario con checkboxes, dropdowns y submit |
| `api.cy.js` | jsonplaceholder.typicode.com | API | GET, POST, 404 — validación de endpoints REST |

---

## Estructura

```
cypress-e2e-suite/
├── e2e/
│   ├── api.cy.js                  # API Testing con cy.request()
│   ├── login.cy.js                # Flujo E2E Swag Labs
│   ├── ingenieriadesoft.cy.js     # Formulario Selenium
│   └── practice/                  # Tests de aprendizaje
├── fixtures/
│   └── example.json
├── support/
│   ├── commands.js                # Comandos personalizados
│   └── e2e.js                     # Configuración global
├── cypress.config.js
└── package.json
```

---

## Configuración

```javascript
// cypress.config.js
baseUrl: 'https://www.saucedemo.com'
viewportWidth: 1280
viewportHeight: 720
video: false
screenshotOnRunFailure: true  // captura automática en fallos
defaultCommandTimeout: 8000
```

---

## Cómo correr los tests

**Requisitos:** Node.js 18+

```bash
# Instalar dependencias
npm install

# Modo visual (interfaz gráfica)
npm run test:open

# Modo headless (CI/CD)
npm test
```

---

## API Testing — cy.request()

Los tests de API validan endpoints REST sin abrir navegador:

```javascript
// Verifica status, estructura y tipos de datos
cy.request('GET', 'https://jsonplaceholder.typicode.com/users/1')
  .then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body).to.have.property('email')
    expect(response.body.email).to.include('@')
  })
```

**Escenarios cubiertos:** GET exitoso · GET lista · POST con status 201 · GET 404 recurso inexistente

---

## Resultados

```
login.cy.js          3/3 ✅
api.cy.js            4/4 ✅
ingenieriadesoft.cy.js 1/1 ✅
─────────────────────────
Total                8/8 ✅
```

---

> Esta suite forma parte de un ecosistema DevSecOps.  
> El pipeline CI/CD que ejecuta estos tests está en [jenkins-devsecops-pipeline](https://github.com/Angh31/jenkins-devsecops-pipeline).
