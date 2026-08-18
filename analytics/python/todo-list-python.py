tarefas = []

def main():
  print("Bem vindoao Sistema de Gerenciamento de Tarefas.")
  while True:
    print("\nMenu:")
    print("1. Adicionar Tarefa")
    print("2. Vizualizar Tarefas")
    print("3. Marcar Tarefa como Concluída")
    print("4. Excluir Tarefa")
    print("5. Sair")

    escolha = input("Digite o número que corresponde a opção desejada: ")

    if escolha == "1":
     descricao = input("Digite a descrição da tarefa: ")
     adicionar_tarefa(descricao)
    elif escolha == "2":
     vizualizar_tarefas()
    elif escolha == "3":
      vizualizar_tarefas()
      indice = int(input("Digite o número da tarefa que deseja marcar como concluída: "))
      marcar_concluida(indice - 1)
    elif escolha == "4":
      vizualizar_tarefas()
      indice = int(input("Digite o número da tarefa que deseja excluir: "))
      remover_tarefa(indice - 1)
    elif escolha == "5":
      print("Saindo do programa. Até logo!")
      break
    else:
      print("Opção inválida. Por favor, escolha uma opção válida.")

def adicionar_tarefa(descricao):
  tarefas.append({"descricao": descricao, "concluida": False})
  print(f"Tarefa '{descricao}' adicionada com sucesso!")

def vizualizar_tarefas():
  if not tarefas:
    print("Nenhuma tarefa encontrada.")
    return
  else: 
    print("\nLista de Tarefas: ")
    for i, tarefa in enumerate(tarefas):
      status = "[X]" if tarefa["concluida"] else "[ ]"
      print(f"{i + 1}. {status} {tarefa ['descricao']}")

def marcar_concluida(indice):
  if 0 <= indice < len(tarefas):
    tarefas[indice]["concluida"] = True
    print("Tarefa marcada como concluída.")
  else:
    print("Índice inválido.")

def remover_tarefa(indice):
  if 0 <= indice < len(tarefas):
    removida = tarefas.pop(indice)
    print(f"Tarefa '{removida['descricao']}' removida com sucesso!")
  else:
    print("Índice inválido.")
