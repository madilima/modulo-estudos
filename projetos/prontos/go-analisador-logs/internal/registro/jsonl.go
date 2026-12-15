package registro

import (
	"encoding/json"
	"errors"
	"fmt"
	"time"
)

// JSONL lê "JSON lines": um objeto JSON por linha, como o que o pacote
// log/slog gera com o JSONHandler:
//
//	{"time":"2026-10-15T08:00:03-03:00","level":"INFO","msg":"requisição","metodo":"GET",
//	 "caminho":"/api/produtos","status":200,"bytes":1534,"duracao_ms":35.2,"ip":"203.0.113.7"}
type JSONL struct{}

// linhaJSON espelha o JSON. Ponteiros permitem saber se o campo VEIO
// (nil = ausente), diferente de vir com valor zero.
type linhaJSON struct {
	Time      *time.Time `json:"time"`
	Metodo    string     `json:"metodo"`
	Caminho   string     `json:"caminho"`
	Status    *int       `json:"status"`
	Bytes     int64      `json:"bytes"`
	DuracaoMs *float64   `json:"duracao_ms"`
	IP        string     `json:"ip"`
}

func (JSONL) Nome() string { return "jsonl" }

func (JSONL) Parse(linha string) (Registro, error) {
	var l linhaJSON
	if err := json.Unmarshal([]byte(linha), &l); err != nil {
		var errSintaxe *json.SyntaxError
		var errTipo *json.UnmarshalTypeError
		var errData *time.ParseError
		switch {
		case errors.As(err, &errData):
			return Registro{}, fmt.Errorf("data %q inválida", errData.Value)
		case errors.As(err, &errTipo):
			return Registro{}, fmt.Errorf("campo %q com tipo errado", errTipo.Field)
		case errors.As(err, &errSintaxe):
			return Registro{}, fmt.Errorf("JSON inválido na posição %d", errSintaxe.Offset)
		default:
			return Registro{}, fmt.Errorf("JSON inválido: %w", err)
		}
	}
	switch {
	case l.Time == nil:
		return Registro{}, errors.New(`campo "time" ausente`)
	case l.Status == nil:
		return Registro{}, errors.New(`campo "status" ausente`)
	case l.DuracaoMs == nil:
		return Registro{}, errors.New(`campo "duracao_ms" ausente`)
	}

	r := Registro{
		Momento: *l.Time,
		IP:      l.IP,
		Metodo:  l.Metodo,
		Caminho: NormalizarCaminho(l.Caminho),
		Status:  *l.Status,
		Bytes:   l.Bytes,
		Duracao: time.Duration(*l.DuracaoMs * float64(time.Millisecond)).Round(time.Millisecond),
	}
	return r, validar(r)
}
