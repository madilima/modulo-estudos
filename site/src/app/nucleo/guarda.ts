/**
 * localStorage que não quebra quando está bloqueado (aba anônima, cookies
 * desligados…). Sem armazenamento o site continua funcionando, só não lembra.
 */
export const Guarda = {
  ler<T>(chave: string, padrao: T): T {
    try {
      const bruto = window.localStorage.getItem(chave);
      return bruto === null ? padrao : (JSON.parse(bruto) as T);
    } catch {
      return padrao;
    }
  },

  gravar(chave: string, valor: unknown): void {
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      /* sem armazenamento o site continua funcionando, só não lembra */
    }
  },
};
