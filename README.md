# Wallet.dat Scanner

Localizador local de arquivos `wallet.dat` do Bitcoin — nos **teus próprios discos, no teu próprio computador**.

> **O que esta ferramenta faz:** ela localiza arquivos chamados `wallet.dat` e lista caminho, tamanho e data de modificação.
>
> **O que ela NÃO faz:** ela não abre o arquivo, não lê o conteúdo, não descriptografa, não faz brute force e **não extrai chave privada de nenhuma carteira**. Um arquivo `wallet.dat` pertence a quem criou a carteira — encontrar um arquivo de outra pessoa não dá direito de usar a chave ou os fundos dele.
>
> Use somente nos teus próprios arquivos e discos.

## Para que serve

Tu já perdeu um arquivo de carteira no meio de vários HDs e pastas? Ou quer organizar teus backups e saber onde estão teus arquivos `wallet.dat`?

Esta ferramenta varre os discos/pastas que tu indicar e mostra, numa interface moderna, onde cada `wallet.dat` está — sem tocar no conteúdo dele.

## Demonstração da interface

Abra `index.html` no navegador para ver a interface: painel escuro, botão **Escanear agora**, progresso em tempo real, console de registro, estatísticas e lista de resultados, com botão **Salvar CSV**.

O botão **Ver demonstração** mostra o painel funcionando com resultados de exemplo. A busca de verdade roda sobre a pasta que tu escolher no navegador, ou no programa para Windows abaixo.

## Versões incluídas

| Versão | Pasta / arquivo | Uso |
| --- | --- | --- |
| Interface web | `index.html` | Abrir no navegador e ver/escanear uma pasta escolhida |
| Programa Windows | `desktop/windows-app/` | App Electron com interface, escaneia discos inteiros |
| Script Python | `scanner.py` | Varredura por linha de comando, sem interface |

## Programa para Windows

```bat
cd desktop\windows-app
npm install
npm start
```

Para gerar o instalador `.exe`:

```bat
npm run dist
```

O instalador sai em `desktop/windows-app/dist/`.

Na interface do programa, tu coloca os discos (ex.: `C:\`, `D:\`), clica em **Escanear**, e ele lista caminho, tamanho e data de cada `wallet.dat` encontrado. Dá pra salvar a lista em CSV.

## Script Python

Precisa do Python 3 instalado.

```bat
python scanner.py C:\ D:\
```

Sem argumento, escaneia a pasta atual. O resultado também é salvo em `wallet-dat-encontrados.csv`.

## Estrutura do projeto

```
wallet-dat-scanner/
├── index.html                  # Interface web (demonstração + busca por pasta)
├── scanner.py                  # Versão em Python, por linha de comando
├── README.md
├── LICENSE
└── desktop/
    └── windows-app/            # Programa Electron para Windows
        ├── package.json
        ├── main.js             # Varredura local (Node.js)
        ├── README.md
        └── app/
            ├── index.html
            ├── css/style.css
            └── js/app.js
```

## Segurança e uso responsável

- Rode somente em computadores e discos teus.
- A ferramenta nunca envia arquivos ou resultados para a internet.
- Ela nunca pede senha de carteira e nunca tenta abrir um `wallet.dat`.
- Se tu encontrar um arquivo que não é teu, não use — ele continua sendo de outra pessoa.

## Licença

MIT — veja `LICENSE`.
