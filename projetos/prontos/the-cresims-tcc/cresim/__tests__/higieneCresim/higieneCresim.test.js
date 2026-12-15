import {test, describe, beforeEach} from "node:test";
import assert from "node:assert/strict";
import criarCresim from "../../src/cresim/criacao.js";
import {descontarPontosDeHigiene, adicionarPontosDeHigiene, tomarBanho} from '../../src/cresim/higiene.js';

// Higiene: limites da barra (0 a 28), validação dos pontos e custos do banho.
describe("Suite de Testes Logica de higiene cresim", async () => {
    let cresimDeTeste
    // Cresim novo a cada teste, sempre com higiene cheia (28).
    beforeEach(()=>{
        cresimDeTeste = criarCresim('Genivaldo', 'GASTRONOMIA')
    })
    test("Deve validar os pontos de higiene do personagem para que não passem de 28 pontos", () => {
        adicionarPontosDeHigiene(cresimDeTeste,50)
        const pontosDeHigieneCresim = cresimDeTeste.pontosDeHigiene

        assert.equal(pontosDeHigieneCresim,28)
    })

    test("Deve retornar um erro caso passe valores negativos as funções ao adicionar Pontos", () => {
        assert.throws(
            () =>{
                 adicionarPontosDeHigiene(cresimDeTeste,-10)
            },
            {
                message: /Os pontos devem ser um número positivo/
            }
        )
    })
    test("Deve retornar um erro caso passe valores negativos as funções ao descontar Pontos", () => {
        assert.throws(
            () =>{
                descontarPontosDeHigiene(cresimDeTeste,-10)
            },
            {
                message: /Os pontos devem ser um número positivo/
            }
        )
    })
    test("Deve recuperar os pontos de higiene maximos ao tomar um banho", () => {
        cresimDeTeste.pontosDeHigiene = 0
        const pontosCresimZerados = cresimDeTeste.pontosDeHigiene

        assert.equal(pontosCresimZerados, 0)

        tomarBanho(cresimDeTeste)
        const pontosCresimRevigorados = cresimDeTeste.pontosDeHigiene

        assert.equal(pontosCresimRevigorados, 28)
    })
    test("Deve descontar 10 Cresceleons ao tomar banho", () => {
        const dinheiroAtualCresim = cresimDeTeste.cresceleons
        tomarBanho(cresimDeTeste)
        const dinheiroAposOBanho = cresimDeTeste.cresceleons

        assert.equal(dinheiroAtualCresim - 10, dinheiroAposOBanho)
    })
    // Desconto maior que o saldo deve parar em 0, e não virar negativo.
    test("Deve zerar os pontos de higiene caso desconte mais pontos do que o personagem possui", () => {
        cresimDeTeste.pontosDeHigiene = 5

        descontarPontosDeHigiene(cresimDeTeste, 10)

        assert.equal(cresimDeTeste.pontosDeHigiene, 0)
    })
    test("Deve retornar erro caso o cresim tente tomar banho sem dinhiro suficiente", async() => {
        cresimDeTeste.cresceleons = 5

        await assert.rejects(async()=>{
            await tomarBanho(cresimDeTeste)
        },{
            name:'Error',
            message:/Cresceleons insuficientes para o banho/
        })
    })
    test("Deve retornar erro se não tiver ao menos de 3000ms de vida restante e tentar tomar um banho", async () => {
        cresimDeTeste.vida = 2500

        await assert.rejects(async()=>{
            await tomarBanho(cresimDeTeste)
        },{
            name:'Error',
            message: /Tempo de vida insuficiente para um banho/
        })

    })
})