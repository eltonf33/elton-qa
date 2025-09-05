const { gerarUsuarioFake } = require("../support/helper")

describe('Cadastro de Usuário', () => {

    let usuario = []
    let nomEscolhido
    beforeEach(() => {
        //Sempre vai carregar a tala inicial
        cy.visit('http://localhost:8080')
        usuario = gerarUsuarioFake()
    })

      //verifica o texto da tela inicial
    it('Verifica se esta na tela inicial',() =>{
        cy.contains('Nome completo').should('exist')
    })
   
    it('Cadastrar novo Usuário', () => {
         //Preenchendo os campos para o cadastrar novo usuário

        cy.get('#nome').type(usuario.nome)
        cy.get('#cpf').type(usuario.cpf)
        cy.get('#celular').type(usuario.celular)
        cy.get('#dt-nascimento').type(usuario.dataNascimento)
        
        //Realizando ação do click no botão salvar
        cy.get('#btn-salvar').click()

        //Validar se cadastrou novo usuario
        cy.contains(usuario.nome).should('be.visible')

        //Limpa os dados para o proximo cadastro
        cy.get('#nome').clear()
        cy.get('#cpf').clear()
        cy.get('#celular').clear()
        cy.get('#dt-nascimento').clear()
    
    })

    it('Realizar a busca por nome dos usuários cadastrados', () => {
        //Usuário já cadastrado (pode ser o primeiro)
        cy.get('table tbody tr td:first-child').then(($nomes) =>{
            const nomes =[...$nomes].map(el => el.innerText.trim())
            // Ao menos um nome no grid
            expect(nomes.length).to.be.greaterThan(0)
            //Pegar um nome aleatorio
            const nomEscolhido = Cypress._.sample(nomes)
            //Escreve no campo de busca o nome
            cy.get('#input-search').type(nomEscolhido)
            cy.get(':nth-child(2) > .btn').click()
            // Valida nome escolhido se aparece
            cy.contains('td', nomEscolhido).should('be.visible')

        })
    

    })

    it('Excluir todos os usuários cadastrado', () => {
        //Deletar todos os usuário cadastrados
        cy.get('.btn-danger').click()
        // Valida que não exista nenhum usuario cadastrado
        cy.contains('td', nomEscolhido).should('not.exist')

    })
})
  
