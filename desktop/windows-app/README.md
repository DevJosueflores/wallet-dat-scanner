# Wallet.dat Scanner — programa para Windows

Interface para localizar arquivos `wallet.dat` nos **teus próprios discos**, no teu computador.

## O que ele faz

- Tu escolhe as pastas/discos (ex.: `C:\`, `D:\`)
- Clica em **Escanear**
- Ele lista caminho, tamanho e data de cada `wallet.dat` encontrado
- Dá pra salvar a lista em CSV

## O que ele NÃO faz

Não abre, não lê o conteúdo, não descriptografa e não extrai chave privada de nenhum arquivo. Só localiza o arquivo. Nada é enviado para a internet.

## Rodar no Windows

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

## Estrutura

- `desktop/windows-app/package.json` — app Electron
- `desktop/windows-app/main.js` — varredura local
- `desktop/windows-app/app/index.html` — interface
- `desktop/windows-app/app/css/style.css`
- `desktop/windows-app/app/js/app.js`
- `scanner.py` — versão em Python, sem interface
- `README.md` — este arquivo
