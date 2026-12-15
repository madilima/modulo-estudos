"""
To-Do List Application - versão web (Flask)

Mesma lógica do todo-list-python.py, mas em vez de input()/print()
no terminal, quem conversa com o usuário é o navegador.

Como rodar:
    pip install flask
    python app.py
Depois abra http://127.0.0.1:5000 no navegador.
"""

import json
import os

from flask import Flask, redirect, render_template, request, url_for

app = Flask(__name__)

# Mesma estrutura do arquivo original: lista de dicionários.
tarefas = []

# Arquivo usado pelos botões "Save Tasks" e "Load Tasks".
ARQUIVO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tarefas.json")


# ---------------------------------------------------------------------------
# Funções de negócio (as mesmas do programa de terminal)
# ---------------------------------------------------------------------------

def adicionar_tarefa(descricao):
  descricao = descricao.strip()
  if not descricao:
    return "Digite uma descrição para a tarefa."
  tarefas.append({"descricao": descricao, "concluida": False})
  return f"Tarefa '{descricao}' adicionada com sucesso!"


def marcar_concluida(indice):
  if 0 <= indice < len(tarefas):
    tarefas[indice]["concluida"] = not tarefas[indice]["concluida"]
    status = "concluída" if tarefas[indice]["concluida"] else "reaberta"
    return f"Tarefa marcada como {status}."
  return "Selecione uma tarefa na lista."


def remover_tarefa(indice):
  if 0 <= indice < len(tarefas):
    removida = tarefas.pop(indice)
    return f"Tarefa '{removida['descricao']}' removida com sucesso!"
  return "Selecione uma tarefa na lista."


def salvar_tarefas():
  with open(ARQUIVO, "w", encoding="utf-8") as arquivo:
    json.dump(tarefas, arquivo, ensure_ascii=False, indent=2)
  return f"{len(tarefas)} tarefa(s) salva(s) em tarefas.json."


def carregar_tarefas():
  if not os.path.exists(ARQUIVO):
    return "Nenhum arquivo salvo encontrado."
  with open(ARQUIVO, "r", encoding="utf-8") as arquivo:
    dados = json.load(arquivo)
  tarefas.clear()
  tarefas.extend(dados)
  return f"{len(tarefas)} tarefa(s) carregada(s) do arquivo."


# ---------------------------------------------------------------------------
# Rotas (cada botão da tela chama uma delas)
# ---------------------------------------------------------------------------

@app.route("/")
def index():
  return render_template("index.html", tarefas=tarefas, mensagem=request.args.get("msg", ""))


@app.route("/adicionar", methods=["POST"])
def rota_adicionar():
  mensagem = adicionar_tarefa(request.form.get("descricao", ""))
  return redirect(url_for("index", msg=mensagem))


@app.route("/concluir", methods=["POST"])
def rota_concluir():
  mensagem = marcar_concluida(_indice_selecionado())
  return redirect(url_for("index", msg=mensagem))


@app.route("/remover", methods=["POST"])
def rota_remover():
  mensagem = remover_tarefa(_indice_selecionado())
  return redirect(url_for("index", msg=mensagem))


@app.route("/salvar", methods=["POST"])
def rota_salvar():
  return redirect(url_for("index", msg=salvar_tarefas()))


@app.route("/carregar", methods=["POST"])
def rota_carregar():
  return redirect(url_for("index", msg=carregar_tarefas()))


def _indice_selecionado():
  """Lê o item selecionado na lista. Devolve -1 se nada foi selecionado."""
  try:
    return int(request.form.get("indice", -1))
  except ValueError:
    return -1


if __name__ == "__main__":
  app.run(debug=True)
