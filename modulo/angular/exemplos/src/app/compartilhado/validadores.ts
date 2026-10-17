import { ValidatorFn } from '@angular/forms';

/** Confere os dois dígitos verificadores do CPF. Aceita com ou sem pontuação. */
export function cpfEhValido(valor: string): boolean {
  const digitos = valor.replace(/\D/g, '');
  // 11 dígitos, e não todos iguais (111.111.111-11 passa na conta, mas é inválido)
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

  const verificador = (quantidade: number) => {
    let soma = 0;
    for (let i = 0; i < quantidade; i++) soma += Number(digitos[i]) * (quantidade + 1 - i);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return verificador(9) === Number(digitos[9]) && verificador(10) === Number(digitos[10]);
}

/** Validador para Reactive Forms: devolve null (válido) ou um objeto com o erro. */
export const cpfValidator: ValidatorFn = (controle) => {
  const valor = String(controle.value ?? '');
  if (!valor) return null; // vazio é problema do Validators.required, não deste
  return cpfEhValido(valor) ? null : { cpf: true };
};
