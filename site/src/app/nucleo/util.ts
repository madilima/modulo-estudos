/** Utilitários sem estado, usados por várias páginas. */

/** "1 texto" / "3 textos" */
export function plural(quantidade: number, singular: string, pluralizado?: string): string {
  return quantidade + ' ' + (quantidade === 1 ? singular : pluralizado || singular + 's');
}

/** 95 → "1h35" · 12 → "12 min" */
export function duracao(minutos: number): string {
  if (minutos < 60) return minutos + ' min';
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return horas + 'h' + (resto ? String(resto).padStart(2, '0') : '');
}

/** Tira acentos e caixa, para comparar texto digitado com texto do índice. */
export function normalizar(texto: string): string {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** "2026-12-15" → "15/12/2026" */
export function dataBr(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  return dia + '/' + mes + '/' + ano;
}

/** Muda à meia-noite e é igual para todo mundo: escolhe o conteúdo "do dia". */
export function diaDoAno(): number {
  const hoje = new Date();
  return Math.floor((hoje.getTime() - new Date(hoje.getFullYear(), 0, 0).getTime()) / 86400000);
}

/** Copia um texto; devolve true se deu certo. */
export async function copiar(texto: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      /* cai no caminho antigo */
    }
  }

  const campo = document.createElement('textarea');
  campo.value = texto;
  campo.setAttribute('readonly', '');
  campo.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.appendChild(campo);
  campo.select();

  let deuCerto = false;
  try {
    deuCerto = document.execCommand('copy');
  } catch {
    deuCerto = false;
  }

  campo.remove();
  return deuCerto;
}

/** Rola até um elemento da página pelo id (o <base href> quebra links "#id"). */
export function rolarPara(id: string, bloco: ScrollLogicalPosition = 'start'): void {
  const alvo = document.getElementById(id);
  if (alvo) alvo.scrollIntoView({ block: bloco });
}
