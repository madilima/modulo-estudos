import {test, describe, beforeEach} from "node:test";
import assert from "node:assert/strict";

import criarCresim from "../../src/cresim/criacao.js";
import {
    comprarItemDeHabilidade,
    definirSenioridadeHabilidade,
    treinarHabilidade
} from "../../src/cresim/evolucaoDeHabilidades.js";

// Compra de itens: os itens vêm da API real, por isso os nomes usados nos testes são fixos.
describe("Testes em compra de itens", async () => {
    let cresimDeTeste
    // Cresim novo a cada teste, para um não interferir no outro.
    beforeEach(()=>{
        cresimDeTeste = criarCresim('Genivaldo', 'GASTRONOMIA')
    })
    test("Deve conseguir comprar um item de habilidade", async () => {
        // Saldo exato do item, para provar que a compra passa no limite.
        cresimDeTeste.cresceleons = 1800
        await comprarItemDeHabilidade(cresimDeTeste, 'GASTRONOMIA', 0)
        const itemComprado = cresimDeTeste.inventario[0]
        assert.strictEqual(itemComprado.nome, "Makita cortadora de cebola")
    });
    test("Deve validar ao tentar comprar um item de habilidade sem Cresceleons suficientes", async() => {
        await assert.rejects(
            async () =>{
                await comprarItemDeHabilidade(cresimDeTeste,'GASTRONOMIA', 0)
            },
            {
                message: /Cresceleons insuficientes para comprar o item/
            }
        )
    })
    test("Deve retornar erro caso a categoria de item comprado for inválida", async() => {
        await assert.rejects(
            async () =>{
                await comprarItemDeHabilidade(cresimDeTeste,'CATEGORIA-INVALIDA', 0)
            },
            {
                message: /Categoria de item inválida/
            }
        )
    })
    test("Deve retornar Erro caso o indice do item não for valido", async()=>{
        await assert.rejects(
            async () =>{
                await comprarItemDeHabilidade(cresimDeTeste,'GASTRONOMIA', 99)
            },
            {
                message: /item não encontrado no indice informado/
            }
        )
    })

})
// Treino: os itens são colocados direto no inventário para não depender da compra.
// O nome do item é o que liga ele à categoria/aspiração no catálogo da API.
describe("Testes em treinamento", () => {
    let cresimDeTeste
    beforeEach(()=>{
        cresimDeTeste = criarCresim('Genivaldo', 'GASTRONOMIA')
        cresimDeTeste.cresceleons = 2000

    })
    test("Deve conseguir concluir um ciclo de treino com habilidade que não é aspiração e receber os pontos corretamente", async () => {
        cresimDeTeste.inventario = [{
            "id": 1,
            "nome": "Lápis mordido",
            "pontos": 3,
            "preco": 1200
        }]

        await treinarHabilidade(cresimDeTeste,0)
        assert.strictEqual(cresimDeTeste.pontuacoesAspiracoes['PINTURA'], 3)
    })
    test("Deve conseguir concluir um ciclo de treino com habilidade que é sua aspiração e receber os pontos corretamente", async() => {
        cresimDeTeste.inventario = [{
            "id": 1,
            "nome": "Makita cortadora de cebola",
            "pontos": 3,
            "preco": 1800
        }]
        await treinarHabilidade(cresimDeTeste,0)
        //O item da ao cresim 3 pontos + 1 pela aspiração
        assert.strictEqual(cresimDeTeste.pontuacoesAspiracoes['GASTRONOMIA'], 4)
    });
    test("Deve perder pontos de energia ao terminar um ciclo de treino", async() => {
        cresimDeTeste.inventario = [{
            "id": 1,
            "nome": "Makita cortadora de cebola",
            "pontos": 3,
            "preco": 1800
        }]
        const saudeInicialCresim = cresimDeTeste.energia
        await treinarHabilidade(cresimDeTeste,0)
        const saudeAposTreino = cresimDeTeste.energia
        assert.strictEqual(saudeAposTreino, saudeInicialCresim - 4)

    });
    test("Deve perder pontos de higiene ao terminar um ciclo de treino", async() => {
        cresimDeTeste.inventario = [{
            "id": 1,
            "nome": "Makita cortadora de cebola",
            "pontos": 3,
            "preco": 1800
        }]
        const pontosDeHigieneIniciais = cresimDeTeste.pontosDeHigiene
        await treinarHabilidade(cresimDeTeste,0)
        const pontosDeHigieneAposTreino = cresimDeTeste.pontosDeHigiene
        assert.strictEqual(pontosDeHigieneAposTreino, pontosDeHigieneIniciais - 2)


    });
    // Treina três vezes com um item de 8 pontos para cruzar a faixa JUNIOR -> PLENO.
    test("Deve avançar o nivel de habilidade quando completar os pontos necessarios", async() => {
        cresimDeTeste.inventario = [{
            "id": 3,
            "nome": "Tinta a óleo dos Alpes suiços",
            "pontos": 8,
            "preco": 3800
        }]
        await treinarHabilidade(cresimDeTeste,0)
        const nivelDeHabilidadeInicial = cresimDeTeste.senioridadeAspiracoes['PINTURA']
        assert.equal(nivelDeHabilidadeInicial,'JUNIOR')

        await treinarHabilidade(cresimDeTeste,0)
        await treinarHabilidade(cresimDeTeste,0)

        //cresim agora deve ter 24 pontos de habilidade chegando ao nivel pleno
        const nivelDeHabilidadePosTreino = cresimDeTeste.senioridadeAspiracoes['PINTURA']
        assert.equal(nivelDeHabilidadePosTreino,'PLENO')

    });
    test("Deve retornar erro caso tente treinar com o inventário vazio", async () => {
        await assert.rejects(async ()=>{
                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /O personagem não possui itens no inventário, sendo assim não consegue treinar nenhuma habilidade/
            })
    })
    test("Deve retornar erro caso o inventário esteja vazio", async () => {
        await assert.rejects(async ()=>{
                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /O personagem não possui itens no inventário, sendo assim não consegue treinar nenhuma habilidade/
            })
    })
    test("Deve perder pontos de higiene ao terminar um ciclo de treino", async() => {
        cresimDeTeste.inventario = [{
            "id": 1,
            "nome": "Makita cortadora de cebola",
            "pontos": 3,
            "preco": 1800
        }]
        await assert.rejects(async ()=>{
                await treinarHabilidade(cresimDeTeste,99)
            },
            {
                message: /O indice selecionado não corresponde a um item válido/

            })

    });
    test("Deve retornar erro caso a energia do cresim seja insuficiente pra treinar", async () => {
        cresimDeTeste.inventario = [{
            "id": 3,
            "nome": "Tinta a óleo dos Alpes suiços",
            "pontos": 8,
            "preco": 3800
        }]
        cresimDeTeste.energia = 2
        await assert.rejects(async ()=>{

                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /Energia insuficiente/
            })
    })
    test("Deve retornar erro caso a higiene do cresim seja insuficiente pra treinar", async () => {
        cresimDeTeste.inventario = [{
            "id": 3,
            "nome": "Tinta a óleo dos Alpes suiços",
            "pontos": 8,
            "preco": 3800
        }]
        cresimDeTeste.pontosDeHigiene = 1
        await assert.rejects(async ()=>{

                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /Higiene insuficiente/
            })
    })
    test("Deve retornar erro caso a vida do cresim seja insuficiente pra treinar", async () => {
        cresimDeTeste.inventario = [{
            "id": 3,
            "nome": "Tinta a óleo dos Alpes suiços",
            "pontos": 8,
            "preco": 3800
        }]
        cresimDeTeste.vida = 2000
        await assert.rejects(async ()=>{

                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /Tempo de vida insuficiente/
            })
    })
    // Item inventado, que não existe em nenhuma categoria da API.
    test("Deve retornar erro caso a categoria do item comprado não seja encontrada", async () => {
        cresimDeTeste.inventario = [{
            "id": 3,
            "nome": "Lápis de tirar fundo de png",
            "pontos": 8,
            "preco": 3800
        }]
        await assert.rejects(async ()=>{

                await treinarHabilidade(cresimDeTeste,0)
            },
            {
                message: /Categoria do item não encontrada/
            })
    })
})
// Senioridade: pontuações escritas na mão para cair em cada faixa (JUNIOR/PLENO/SENIOR).
describe("Testes definição de Senioridade", async () => {
    let cresimDeTeste
    beforeEach(() => {
        cresimDeTeste = criarCresim('Genivaldo', 'GASTRONOMIA')
    })
    test("Deve retornar senioridade invalida se pontos forem menores ou iguais a zero", async () => {
        cresimDeTeste.pontuacoesAspiracoes = {GASTRONOMIA : 0}
        const resultado = definirSenioridadeHabilidade(cresimDeTeste)
        assert.strictEqual(resultado.GASTRONOMIA , 'Senioridade inválida')
    })
    test("Deve calcular corretamente a senioridade para as habilidades", async () => {
        cresimDeTeste.pontuacoesAspiracoes = {
            GASTRONOMIA : 10,
            PINTURA: 20,
            JOGOS: 30
        }
        const resultado = definirSenioridadeHabilidade(cresimDeTeste)
        assert.strictEqual(resultado.GASTRONOMIA, 'JUNIOR')
        assert.strictEqual(resultado.PINTURA, 'PLENO')
        assert.strictEqual(resultado.JOGOS, 'SENIOR')
    })

})