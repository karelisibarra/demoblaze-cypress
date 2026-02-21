describe('Flujo de compra Demoblaze', () => {

  beforeEach(() => {
    cy.visit('https://www.demoblaze.com/')
  })

  it('Compra exitosa de dos productos', () => {

    cy.fixture('buy').then((data) => {

      // Producto 1
      cy.contains('Samsung galaxy s6').click()
      cy.contains('Add to cart').click()
      cy.on('window:alert', () => true)
      cy.wait(1000)
      cy.contains('Home').click()

      // Producto 2
      cy.contains('Nokia lumia 1520').click()
      cy.contains('Add to cart').click()
      cy.on('window:alert', () => true)
      cy.wait(1000)

      // Carrito
      cy.contains('Cart').click()
      cy.contains('Samsung galaxy s6').should('exist')
      cy.contains('Nokia lumia 1520').should('exist')

      // Compra
      cy.contains('Place Order').click()

      cy.get('#name').type(data.name)
      cy.get('#country').type(data.country)
      cy.get('#city').type(data.city)
      cy.get('#card').type(data.card)
      cy.get('#month').type(data.month)
      cy.get('#year').type(data.year)

      cy.contains('Purchase').click()

      // Validación final
      cy.contains('Thank you for your purchase').should('be.visible')
      cy.contains('OK').click()
    })
  })
})
