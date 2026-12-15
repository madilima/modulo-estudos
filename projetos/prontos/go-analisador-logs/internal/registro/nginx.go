package registro

import (
	"errors"
	"fmt"
	"regexp"
	"strconv"
	"time"
)

// Nginx lê o formato de texto do Nginx com o tempo de resposta no final
// (o "combined" sem referer e user-agent, mais o $request_time):
//
//	203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET /api/produtos?pagina=2 HTTP/1.1" 200 1534 0.035
//	IP             data e hora                    requisição                          status bytes segundos
type Nginx struct{}

// A expressão regular é compilada UMA vez, quando o programa começa.
var reNginx = regexp.MustCompile(
	`^(\S+) \S+ \S+ \[([^\]]+)\] "(\S+) (\S+)(?: [^"]*)?" (\S+) (\S+) (\S+)$`,
)

// Formato de data do Nginx, escrito com a data de referência do Go.
const layoutNginx = "02/Jan/2006:15:04:05 -0700"

func (Nginx) Nome() string { return "nginx" }

func (Nginx) Parse(linha string) (Registro, error) {
	m := reNginx.FindStringSubmatch(linha)
	if m == nil {
		return Registro{}, errors.New("linha fora do formato do Nginx")
	}
	// m[0] é a linha inteira; os grupos começam em m[1].
	ip, data, metodo, caminho, status, bytes, segundos := m[1], m[2], m[3], m[4], m[5], m[6], m[7]

	momento, err := time.Parse(layoutNginx, data)
	if err != nil {
		return Registro{}, fmt.Errorf("data %q inválida", data)
	}
	st, err := strconv.Atoi(status)
	if err != nil {
		return Registro{}, fmt.Errorf("status %q inválido", status)
	}
	var b int64
	if bytes != "-" { // o Nginx escreve "-" quando não enviou corpo
		if b, err = strconv.ParseInt(bytes, 10, 64); err != nil {
			return Registro{}, fmt.Errorf("bytes %q inválido", bytes)
		}
	}
	seg, err := strconv.ParseFloat(segundos, 64)
	if err != nil {
		return Registro{}, fmt.Errorf("tempo de resposta %q inválido", segundos)
	}

	r := Registro{
		Momento: momento,
		IP:      ip,
		Metodo:  metodo,
		Caminho: NormalizarCaminho(caminho),
		Status:  st,
		Bytes:   b,
		Duracao: time.Duration(seg * float64(time.Second)).Round(time.Millisecond),
	}
	return r, validar(r)
}
