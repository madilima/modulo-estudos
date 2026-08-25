// Empregos inventados para os testes, no mesmo formato que a API devolve.
// Lista com dois cargos, usada onde o teste precisa procurar por categoria.
export const empregosTeste = [
    {
        "id": 1,
        "cargo": "Restaurador de Impacto Meta-Humano",
        "categoria": "LIMPADOR DE CENAS DE SUPER-HEROIS",
        "salario": [
            {"nivel": "JUNIOR", "valor": 160},
            {"nivel": "PLENO", "valor": 250},
            {"nivel": "SENIOR", "valor": 340}
        ]
    },
    {
        "id": 2,
        "cargo": "Assistente do indiana Jones",
        "categoria": "ARQUEOLOGO DE RELIQUIAS",
        "salario": [
            {"nivel": "JUNIOR", "valor": 130},
            {"nivel": "PLENO", "valor": 220},
            {"nivel": "SENIOR", "valor": 280}
        ]
    },
]

// Um emprego só, para os testes que já recebem o emprego pronto.
export const empregoTeste = {
        "id": 1,
        "cargo": "Restaurador de Impacto Meta-Humano",
        "categoria": "LIMPADOR DE CENAS DE SUPER-HEROIS",
        "salario": [
            {"nivel": "JUNIOR", "valor": 160},
            {"nivel": "PLENO", "valor": 250},
            {"nivel": "SENIOR", "valor": 340}
        ]
    }
