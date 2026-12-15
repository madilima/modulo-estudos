// Package registro define o que é uma linha de log já interpretada
// (Registro) e os leitores (parsers) de cada formato suportado.
package registro

import (
	"errors"
	"fmt"
	"path/filepath"
	"strings"
	"time"
)

// Registro é uma requisição HTTP extraída de uma linha de log.
type Registro struct {
	Momento time.Time
	IP      string
	Metodo  string
	Caminho string // já normalizado: sem query string e com :id no lugar de números
	Status  int
	Bytes   int64
	Duracao time.Duration
}

// Endpoint identifica a rota: "GET /api/produtos/:id".
func (r Registro) Endpoint() string {
	return r.Metodo + " " + r.Caminho
}

// Parser transforma uma linha de texto num Registro.
// Cada formato de log tem a sua implementação.
type Parser interface {
	Parse(linha string) (Registro, error)
	Nome() string
}

// ErrFormatoDesconhecido indica uma extensão de arquivo que não sabemos ler.
var ErrFormatoDesconhecido = errors.New("formato de arquivo desconhecido")

// ParserPara escolhe o parser pela extensão do arquivo.
// Um ".gz" no final é ignorado aqui (a descompressão é feita por quem lê).
func ParserPara(caminho string) (Parser, error) {
	nome := strings.TrimSuffix(strings.ToLower(caminho), ".gz")
	switch filepath.Ext(nome) {
	case ".log", ".txt":
		return Nginx{}, nil
	case ".jsonl", ".ndjson":
		return JSONL{}, nil
	default:
		return nil, fmt.Errorf("%w: %s (use .log, .txt, .jsonl ou .ndjson, com ou sem .gz)",
			ErrFormatoDesconhecido, filepath.Base(caminho))
	}
}

// Suportado diz se o arquivo tem uma extensão que sabemos ler.
func Suportado(caminho string) bool {
	_, err := ParserPara(caminho)
	return err == nil
}

// validar confere os campos comuns a todos os formatos.
func validar(r Registro) error {
	switch {
	case r.Metodo == "":
		return errors.New("método vazio")
	case !strings.HasPrefix(r.Caminho, "/"):
		return fmt.Errorf("caminho %q inválido", r.Caminho)
	case r.Status < 100 || r.Status > 599:
		return fmt.Errorf("status %d fora da faixa 100-599", r.Status)
	case r.Duracao < 0:
		return fmt.Errorf("duração negativa: %v", r.Duracao)
	case r.Bytes < 0:
		return fmt.Errorf("bytes negativos: %d", r.Bytes)
	}
	return nil
}
