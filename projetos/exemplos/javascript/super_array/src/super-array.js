/**
 * SuperArray
 *
 * Estrutura de dados que reimplementa, do zero, alguns métodos de array.
 * Nenhum método nativo de Array é utilizado: apenas laços, acesso por índice
 * e a propriedade `length`. Os métodos mais complexos reaproveitam os mais
 * simples (map e filter usam o forEach, por exemplo).
 */
export default class SuperArray {
  constructor(itens = []) {
    this.itens = itens;
  }

  /**
   * Adiciona um item novo ao final do SuperArray.
   * @param {*} item Item a ser adicionado no array.
   * @returns {void}
   */
  push(item) {
    this.itens[this.itens.length] = item;
  }

  /**
   * Remove e devolve o último item do SuperArray.
   * @returns {*} O item removido, ou undefined se o array estiver vazio.
   */
  pop() {
    if (this.itens.length === 0) {
      return undefined;
    }

    const ultimo = this.itens[this.itens.length - 1];
    this.itens.length = this.itens.length - 1;

    return ultimo;
  }

  /**
   * Percorre todos os itens do array.
   * @param {(item: *) => void} callback Executado a cada iteração.
   * @returns {void}
   */
  forEach(callback) {
    for (let i = 0; i < this.itens.length; i++) {
      callback(this.itens[i]);
    }
  }

  /**
   * Retorna um novo SuperArray com os elementos remapeados.
   * @param {(item: *) => *} callback Deve retornar o novo item.
   * @returns {SuperArray} SuperArray com os itens mapeados.
   */
  map(callback) {
    const mapeados = new SuperArray();

    this.forEach((item) => {
      mapeados.push(callback(item));
    });

    return mapeados;
  }

  /**
   * Retorna um novo SuperArray apenas com os elementos que passaram no teste.
   * @param {(item: *) => boolean} callback Deve retornar um Boolean.
   * @returns {SuperArray} SuperArray com os itens filtrados.
   */
  filter(callback) {
    const filtrados = new SuperArray();

    this.forEach((item) => {
      if (callback(item)) {
        filtrados.push(item);
      }
    });

    return filtrados;
  }

  /**
   * Retorna o primeiro item que satisfaça o callback fornecido.
   * @param {(item: *) => boolean} callback Deve retornar um Boolean.
   * @returns {*} O item encontrado ou undefined.
   */
  find(callback) {
    for (let i = 0; i < this.itens.length; i++) {
      if (callback(this.itens[i])) {
        return this.itens[i];
      }
    }

    return undefined;
  }

  /**
   * Reduz todo o array em um único valor.
   * @param {(acumulador: *, item: *) => *} callback Deve retornar o acumulador.
   * @param {...*} valorInicial Valor do acumulador na primeira chamada. Se não
   * for informado, o primeiro item do array é usado como valor inicial.
   * @returns {*} Um único valor de qualquer tipo.
   */
  reduce(callback, ...valorInicial) {
    const temValorInicial = valorInicial.length > 0;

    let acumulador = temValorInicial ? valorInicial[0] : this.itens[0];
    let indiceInicial = temValorInicial ? 0 : 1;

    for (let i = indiceInicial; i < this.itens.length; i++) {
      acumulador = callback(acumulador, this.itens[i]);
    }

    return acumulador;
  }
}

export { SuperArray };
