"""
Miau.py — o motor do jogo.

Roda dentro do navegador (Pyodide, num Web Worker) e também no Python do
computador, para testar as soluções (veja verificar.py).

O código de quem joga não mexe na tela: ele roda aqui, num mundo simulado, e
cada ação do gato (andar, virar, pegar, miar) vira um item da lista `acoes`.
Depois a tela só reproduz essa lista como animação.

Entrada:  rodar(codigo, nivel_json)
Saída:    texto JSON com o resultado de cada mapa e dos requisitos do nível.
"""

import ast
import json
import sys
import traceback
import types

ARQUIVO = "<seu código>"
LIMITE_ACOES = 800      # andar, virar, pegar, miar
LIMITE_CONSULTAS = 5000 # tem_peixe, parede_a_frente: pega `while` que nunca termina

DIRECOES = ["norte", "leste", "sul", "oeste"]
DELTA = {"norte": (0, -1), "leste": (1, 0), "sul": (0, 1), "oeste": (-1, 0)}


class ErroDoGato(Exception):
    """Algo que o gato não consegue fazer. Quem joga pode capturar com try/except."""


class Parede(ErroDoGato):
    """O gato tentou andar para dentro de uma parede."""


class SemPeixe(ErroDoGato):
    """O gato tentou pegar um peixe onde não há."""


class Cansou(BaseException):
    """Limite de ações: herda de BaseException para um `except Exception` não engolir."""


class Mundo:
    """O tabuleiro: '#' é parede, 'P' é peixe, 'G' é o gato, '.' é chão."""

    def __init__(self, mapa):
        self.paredes = set()
        self.peixes = set()
        self.x = self.y = 0
        linhas = mapa["linhas"]
        self.altura = len(linhas)
        self.largura = max(len(linha) for linha in linhas)
        for y, linha in enumerate(linhas):
            for x, celula in enumerate(linha):
                if celula == "#":
                    self.paredes.add((x, y))
                elif celula == "P":
                    self.peixes.add((x, y))
                elif celula == "G":
                    self.x, self.y = x, y
        self.direcao = mapa.get("direcao", "leste")
        self.final = tuple(mapa["final"]) if mapa.get("final") else None
        self.acoes = []
        self.falas = []
        self.saida = []
        self.consultas = 0

    # ---------- regras do tabuleiro ----------

    def livre(self, x, y):
        dentro = 0 <= x < self.largura and 0 <= y < self.altura
        return dentro and (x, y) not in self.paredes

    def registrar(self, acao):
        if len(self.acoes) >= LIMITE_ACOES:
            raise Cansou(
                "O gato cansou: foram mais de %d ações. Deve haver um laço que nunca termina." % LIMITE_ACOES
            )
        self.acoes.append(acao)

    def consultar(self):
        self.consultas += 1
        if self.consultas > LIMITE_CONSULTAS:
            raise Cansou(
                "O gato ficou olhando sem sair do lugar: um laço nunca termina. "
                "Confira se ele anda ou vira dentro do laço."
            )

    # ---------- o que quem joga pode chamar ----------

    def andar(self, passos=1):
        if isinstance(passos, bool) or not isinstance(passos, int):
            raise ErroDoGato("andar() recebe um número inteiro de passos, como andar(3).")
        if passos < 1:
            raise ErroDoGato("andar() precisa de pelo menos 1 passo.")
        dx, dy = DELTA[self.direcao]
        for _ in range(passos):
            nx, ny = self.x + dx, self.y + dy
            if not self.livre(nx, ny):
                self.registrar({"t": "bater", "x": self.x, "y": self.y})
                raise Parede("Ai! O gato bateu na parede. Confira quantos passos ele dá.")
            self.x, self.y = nx, ny
            self.registrar({"t": "andar", "x": nx, "y": ny})

    def virar_esquerda(self):
        self.direcao = DIRECOES[(DIRECOES.index(self.direcao) - 1) % 4]
        self.registrar({"t": "virar", "d": self.direcao})

    def virar_direita(self):
        self.direcao = DIRECOES[(DIRECOES.index(self.direcao) + 1) % 4]
        self.registrar({"t": "virar", "d": self.direcao})

    def pegar(self):
        if (self.x, self.y) not in self.peixes:
            self.registrar({"t": "vazio", "x": self.x, "y": self.y})
            raise SemPeixe("Não há peixe aqui para pegar. Use tem_peixe() para conferir antes.")
        self.peixes.discard((self.x, self.y))
        self.registrar({"t": "pegar", "x": self.x, "y": self.y})

    def tem_peixe(self):
        self.consultar()
        return (self.x, self.y) in self.peixes

    def parede_a_frente(self):
        self.consultar()
        dx, dy = DELTA[self.direcao]
        return not self.livre(self.x + dx, self.y + dy)

    def miar(self, texto="Miau!"):
        texto = str(texto)
        self.falas.append(texto)
        self.registrar({"t": "miar", "texto": texto})

    def funcoes(self):
        return {
            "andar": self.andar,
            "virar_esquerda": self.virar_esquerda,
            "virar_direita": self.virar_direita,
            "pegar": self.pegar,
            "tem_peixe": self.tem_peixe,
            "parede_a_frente": self.parede_a_frente,
            "miar": self.miar,
            "Parede": Parede,
            "SemPeixe": SemPeixe,
        }


class Saida:
    """Recebe o que o print() escreve e guarda no mundo (vira o console da tela)."""

    def __init__(self, mundo):
        self.mundo = mundo
        self.pedaco = ""

    def write(self, texto):
        self.pedaco += texto
        while "\n" in self.pedaco:
            linha, self.pedaco = self.pedaco.split("\n", 1)
            self.mundo.saida.append(linha)
            if len(self.mundo.saida) > 200:
                raise Cansou("print() demais: mais de 200 linhas.")
        return len(texto)

    def flush(self):
        if self.pedaco:
            self.mundo.saida.append(self.pedaco)
            self.pedaco = ""


# ---------- mensagens de erro em português ----------

def linha_do_erro(erro):
    if isinstance(erro, SyntaxError) and erro.filename == ARQUIVO:
        return erro.lineno
    linha = None
    for quadro in traceback.extract_tb(erro.__traceback__):
        if quadro.filename == ARQUIVO:
            linha = quadro.lineno
    return linha


def explicar(erro):
    nome = type(erro).__name__
    if isinstance(erro, (ErroDoGato, Cansou)):
        return str(erro)
    if isinstance(erro, IndentationError):
        return "Recuo (indentação) errado: as linhas de dentro de um for, if, while ou def ficam 4 espaços para a direita."
    if isinstance(erro, SyntaxError):
        dica = ""
        texto = (erro.text or "").strip()
        if texto.startswith(("for ", "while ", "if ", "elif ", "else", "def ")) and not texto.endswith(":"):
            dica = " Faltou os dois-pontos (:) no fim da linha?"
        return "O Python não entendeu esta linha (erro de sintaxe)." + dica
    if isinstance(erro, UnboundLocalError):
        partes = str(erro).split("'")
        nome = partes[1] if len(partes) > 2 else "?"
        return (
            "A função tenta mudar a variável '%s', que foi criada fora dela (UnboundLocalError). "
            "Dentro de uma função, atribuir a um nome cria uma variável nova, só dela. "
            "Prefira devolver o valor com return e somar do lado de fora." % nome
        )
    if isinstance(erro, NameError):
        # erro.name só existe a partir do Python 3.10; a mensagem tem o nome entre aspas
        faltando = getattr(erro, "name", None)
        if not faltando:
            partes = str(erro).split("'")
            faltando = partes[1] if len(partes) > 2 else str(erro)
        return (
            "O nome '%s' não existe aqui. Confira se digitou certo, se criou a variável antes "
            "ou se importou o que precisa." % faltando
        )
    if isinstance(erro, TypeError):
        return "Tipo errado numa chamada (TypeError): " + str(erro)
    if isinstance(erro, KeyError):
        return "Essa chave não existe no dicionário (KeyError): " + str(erro)
    if isinstance(erro, IndexError):
        return "Posição fora da lista (IndexError): " + str(erro)
    if isinstance(erro, RecursionError):
        return "Uma função chamou a si mesma vezes demais (RecursionError)."
    return "%s: %s" % (nome, erro)


# ---------- requisitos do nível (conferidos na árvore do código) ----------

TIPOS_DE_NO = {
    "for": ast.For,
    "while": ast.While,
    "if": ast.If,
    "def": ast.FunctionDef,
    "dict": ast.Dict,
    "fstring": ast.JoinedStr,
    "import": (ast.Import, ast.ImportFrom),
    "return": ast.Return,
    "try": ast.Try,
    "break": ast.Break,
    "class": ast.ClassDef,
    "listcomp": ast.ListComp,
    "logico": (ast.And, ast.Or),
    "lambda": ast.Lambda,
    "global": (ast.Global, ast.Nonlocal),
}

LACOS = (ast.For, ast.While)


def linhas_de_codigo(codigo):
    return [
        linha for linha in codigo.splitlines()
        if linha.strip() and not linha.strip().startswith("#")
    ]


def conferir_requisito(requisito, arvore, codigo):
    tipo = requisito["tipo"]
    nos = list(ast.walk(arvore)) if arvore is not None else []
    if tipo == "usa":
        return any(isinstance(no, TIPOS_DE_NO[requisito["no"]]) for no in nos)
    if tipo == "nao_usa":
        return arvore is not None and not any(isinstance(no, TIPOS_DE_NO[requisito["no"]]) for no in nos)
    if tipo == "max_linhas":
        return len(linhas_de_codigo(codigo)) <= requisito["n"]
    if tipo == "funcao":
        return any(isinstance(no, ast.FunctionDef) and no.name == requisito["nome"] for no in nos)
    if tipo == "funcao_com_parametro":
        return any(isinstance(no, ast.FunctionDef) and no.args.args for no in nos)
    if tipo == "usa_nome":
        return any(isinstance(no, ast.Name) and no.id == requisito["nome"] for no in nos)
    if tipo == "nao_usa_nome":
        return arvore is not None and not any(
            (isinstance(no, ast.Name) and no.id == requisito["nome"])
            or (isinstance(no, ast.Attribute) and no.attr == requisito["nome"])
            for no in nos
        )
    if tipo == "chama":
        return any(
            isinstance(no, ast.Call) and isinstance(no.func, ast.Name) and no.func.id == requisito["nome"]
            for no in nos
        )
    if tipo == "metodo":
        return any(
            isinstance(no, ast.Call) and isinstance(no.func, ast.Attribute) and no.func.attr == requisito["nome"]
            for no in nos
        )
    if tipo == "laco_aninhado":
        return any(
            isinstance(laco, LACOS) and any(isinstance(dentro, LACOS) for dentro in ast.walk(laco) if dentro is not laco)
            for laco in nos
        )
    if tipo == "recursao":
        # uma função que chama a si mesma dentro do próprio corpo
        for funcao in nos:
            if isinstance(funcao, ast.FunctionDef):
                for no in ast.walk(funcao):
                    if isinstance(no, ast.Call) and isinstance(no.func, ast.Name) and no.func.id == funcao.name:
                        return True
        return False
    raise ValueError("Requisito desconhecido: " + tipo)


# ---------- rodar um mapa ----------

def rodar_mapa(codigo_compilado, mapa, modulo_apenas):
    mundo = Mundo(mapa)
    funcoes = mundo.funcoes()

    modulo = types.ModuleType("gato")
    modulo.__doc__ = "As ações do gato: andar, virar, pegar, miar e os sensores."
    for nome, funcao in funcoes.items():
        setattr(modulo, nome, funcao)
    sys.modules["gato"] = modulo

    ambiente = {"__name__": "__main__", "__builtins__": __builtins__}
    if not modulo_apenas:
        ambiente.update(funcoes)
    for nome, valor in mapa.get("variaveis", {}).items():
        # o JSON não tem tuplas: uma lista de listas vira uma lista de tuplas
        if isinstance(valor, list) and valor and all(isinstance(item, list) for item in valor):
            valor = [tuple(item) for item in valor]
        ambiente[nome] = valor

    erro = None
    saida_original = sys.stdout
    sys.stdout = Saida(mundo)
    try:
        exec(codigo_compilado, ambiente)
    except (Exception, Cansou) as e:  # o erro é de quem joga: vira mensagem, não derruba o jogo
        erro = {"mensagem": explicar(e), "linha": linha_do_erro(e)}
    finally:
        sys.stdout.flush()
        sys.stdout = saida_original
        sys.modules.pop("gato", None)

    faltam = len(mundo.peixes)
    fala_esperada = mapa.get("fala")
    fala_ok = fala_esperada is None or (mundo.falas and mundo.falas[-1] == fala_esperada)
    em_casa = mundo.final is None or (mundo.x, mundo.y) == mundo.final
    sucesso = erro is None and faltam == 0 and bool(fala_ok) and em_casa

    motivo = None
    if erro is None and not sucesso:
        if faltam:
            motivo = "Ainda falta%s %d peixe%s." % ("m" if faltam > 1 else "", faltam, "s" if faltam > 1 else "")
        elif not em_casa:
            motivo = "O gato pegou os peixes, mas precisa terminar na caminha."
        else:
            ultima = mundo.falas[-1] if mundo.falas else None
            motivo = 'O gato precisava miar "%s" no fim%s.' % (
                fala_esperada,
                ', mas miou "%s"' % ultima if ultima else ", mas não miou nada",
            )

    return {
        "acoes": mundo.acoes,
        "saida": mundo.saida,
        "erro": erro,
        "motivo": motivo,
        "sucesso": sucesso,
    }


def rodar(codigo, nivel_json):
    nivel = json.loads(nivel_json)

    arvore = None
    erro_sintaxe = None
    compilado = None
    try:
        arvore = ast.parse(codigo, ARQUIVO)
        compilado = compile(arvore, ARQUIVO, "exec")
    except SyntaxError as e:
        erro_sintaxe = {"mensagem": explicar(e), "linha": e.lineno}

    requisitos = [
        {"texto": r["texto"], "ok": bool(conferir_requisito(r, arvore, codigo))}
        for r in nivel.get("requisitos", [])
    ]

    if erro_sintaxe:
        mapas = [
            {"acoes": [], "saida": [], "erro": erro_sintaxe, "motivo": None, "sucesso": False}
            for _ in nivel["mapas"]
        ]
    else:
        mapas = [rodar_mapa(compilado, mapa, nivel.get("modulo", False)) for mapa in nivel["mapas"]]

    resolvido = all(m["sucesso"] for m in mapas) and all(r["ok"] for r in requisitos)
    return json.dumps({"mapas": mapas, "requisitos": requisitos, "resolvido": resolvido})
