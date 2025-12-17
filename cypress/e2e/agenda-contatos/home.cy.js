/// <reference types="cypress" />

describe('Testes para a home', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })
    
    it('Deve incluir um novo contato', () => {
        cy.get('[type="text"]').type('Nome Sobrenome')
        cy.get('[type="email"]').type('nome.sobrenome@ebac.com.br')
        cy.get('[type="tel"]').type('51999887766')
        cy.get('.adicionar').click()
        cy.get('.eQdhbg').should('have.length', 4)
        cy.screenshot('inclusão de contato')
    })

    it('Deve alterar um contato', () => {
        cy.get(':nth-child(4) > .sc-gueYoa > .edit').click()
        cy.get('[type="email"]').clear().type('felipe@ebac.com.br')
        cy.get('.alterar').click()
        cy.get('.eQdhbg').should('have.length', 4)
        cy.screenshot('alteração de contato')
    })

    it('Deve remover um contato', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .delete').click()
        cy.get('.eQdhbg').should('have.length', 3)
        cy.screenshot('remoção de um contato')
    }) 
})