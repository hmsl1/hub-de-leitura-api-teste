/// <refence types="cypress" />

let token
beforeEach(() => {
    cy.geraToken('admin@biblioteca.com', 'admin123').then(tkn => {
        token = tkn
    })
})

describe('GET - Teste de API - Gestão de usuários', () => {

    it('GET -Deve listar usuários com sucesso', () => {
        cy.api({
            method: 'GET',
            url: '/users',
            headers: { 'authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.users).to.be.an('array')
        })
    });
    it('Deve validar propriedades de um usuário', () => {
        cy.api({
            method: 'GET',
            url: '/users',
            headers: { 'authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.users[0]).to.have.property('id')
            expect(response.body.users[0]).to.have.property('name')
            expect(response.body.users[0]).to.have.property('email')
        })
    });

    it('Deve listar um usário com sucesso buscando por id', () => {
        cy.api({
            method: 'GET',
            url: '/users/2',
            headers: { 'authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('id', 2)
            expect(response.body).to.have.property('name')
            expect(response.body).to.have.property('email')

        })
    })

    it('Deve listar um usuário com sucesso usando filtro - paramêtros', () => {
        cy.api({
            method: 'GET',
            url: '/users',
            headers: { 'authorization': token },
            qs: {
                page: 1,
                limit: 20,
                search: 'usuário'
            }
        }).should((response) => {
            expect(response.status).to.eq(200)
        })
    })
})

describe('POST - Teste de API - Gestão de usuários', () => {
    it('Deve cadastrar um usuário com sucesso', () => {
        let email = `maria${Date.now()}@email.com`
        cy.api({
            method: 'POST',
            url: '/users',
            body: {
                "name": "Maria Santos",
                "email": email,
                "password": "senha123"
            }
        }).should((response) => {
            expect(response.status).to.eq(201)
            expect(response.body.message).to.eq('Usuário criado com sucesso.')
        })
    })
    it('Deve validar um usuário cadastrado com email inválido', () => {
        cy.api({
            method: 'POST',
            url: '/users',
            body: {
                "name": "Maria Santos",
                "email": "maria2email.com",
                "password": "senha123"
            },
            failOnStatusCode: false
        }).should((response) => {
            expect(response.status).to.eq(400)
            expect(response.body.message).to.eq('Formato de email inválido.')
        })
    })
})

describe('PUT - Teste de API - Gestão de usuários', () => {
    it('Deve atualizar um usuário com sucesso', () => {
        cy.api({
            method: 'PUT',
            url: '/users/8',
            headers: { 'authorization': token },
            body: {

                "name": "João da Silva Santos Alterado",
                "email": "joao.novo.alterado@email.com",
                "password": "novaSenha123alterada"
            }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Usuário atualizado com sucesso.')
        })
    });

    it('Deve atualizar um usuário com sucesso de forma dinâmica', () => {
        let email = `joao${Date.now()}@email.com`
        cy.cadastrarUsuario('João da Silva Santos', email, 'senha123').then((userId) => {
            cy.api({
                method: 'PUT',
                url: '/users/' + userId,
                headers: { 'authorization': token },
                body: {

                    "name": "João da Silva Santos Alterado",
                    "email": email,
                    "password": "novaSenha123alterada"
                }
            }).should((response) => {
                expect(response.status).to.eq(200)
                expect(response.body.message).to.eq('Usuário atualizado com sucesso.')
            })
        })
    })
});

describe('DELETE - Teste de API - Gestão de usuários', () => {
    it.skip('Deve deletar um usuário com sucesso', () => {
        cy.api({
            method: 'DELETE',
            url: '/users/10',
            headers: { 'authorization': token }
        }).should((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Usuário removido com sucesso.')
        })
    })

    it('Deve deletar um usuário com sucesso de forma dinâmica', () => {
        cy.cadastrarUsuario('João da Silva Deletar', `joao${Date.now()}@email.com`, 'senha123').then((userId) => {
            cy.api({
                method: 'DELETE',
                url: `/users/${userId}`,
                headers: { 'authorization': token }
            }).should((response) => {
                expect(response.status).to.eq(200)
                expect(response.body.message).to.eq('Usuário removido com sucesso.')
            })
        })
    })
})    