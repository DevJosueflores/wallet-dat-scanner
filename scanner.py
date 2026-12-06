#!/usr/bin/env python3
"""
Scanner local de wallet.dat — apenas para os TEUS arquivos, no TEU computador.

O que ele faz:
- Varre as pastas/discos que tu indicar procurando arquivos chamados
  wallet.dat (e, opcionalmente, *.dat de carteiras).
- Mostra caminho, tamanho e data de modificação de cada arquivo encontrado.
- Salva o resultado em wallet-dat-encontrados.csv na mesma pasta do script.

O que ele NÃO faz:
- Não abre, não lê o conteúdo, não descriptografa e não extrai chave
  privada de nenhum arquivo. Só lista onde o arquivo está.
- Não envia nada para a internet. Tudo fica no teu computador.

Uso no Windows:
  python scanner.py
  python scanner.py C:\ D:\
  python scanner.py C:\Users\Josue\Documents

Uso no Linux/macOS:
  python3 scanner.py
  python3 scanner.py /home/josue /mnt/hd-externo
"""

import csv
import os
import sys
from datetime import datetime

ALVOS = {"wallet.dat"}
SAIDA = "wallet-dat-encontrados.csv"


def escanear(raiz):
    achados = []
    for pasta, _pastas, arquivos in os.walk(raiz, topdown=True):
        # Pula pastas de sistema que costumam travar a varredura no Windows.
        _pastas[:] = [
            p for p in _pastas
            if p.lower() not in {"$recycle.bin", "system volume information"}
        ]
        for nome in arquivos:
            if nome.lower() in ALVOS:
                caminho = os.path.join(pasta, nome)
                try:
                    info = os.stat(caminho)
                    achados.append({
                        "caminho": caminho,
                        "tamanho_bytes": info.st_size,
                        "modificado_em": datetime.fromtimestamp(
                            info.st_mtime
                        ).isoformat(timespec="seconds"),
                    })
                except OSError as erro:
                    print(f"  ! não consegui ler {caminho}: {erro}")
    return achados


def main():
    raizes = sys.argv[1:] or [os.getcwd()]
    todos = []
    for raiz in raizes:
        print(f"Escaneando: {raiz}")
        if not os.path.isdir(raiz):
            print(f"  ! pasta não encontrada: {raiz}")
            continue
        try:
            todos.extend(escanear(raiz))
        except PermissionError as erro:
            print(f"  ! sem permissão em {raiz}: {erro}")

    print()
    if not todos:
        print("Nenhum wallet.dat encontrado nas pastas escaneadas.")
        return

    print(f"Encontrados {len(todos)} arquivo(s):")
    for item in todos:
        print(f"  - {item['caminho']} ({item['tamanho_bytes']} bytes, "
              f"modificado em {item['modificado_em']})")

    with open(SAIDA, "w", newline="", encoding="utf-8") as f:
        escritor = csv.DictWriter(
            f, fieldnames=["caminho", "tamanho_bytes", "modificado_em"])
        escritor.writeheader()
        escritor.writerows(todos)
    print(f"\nResultado salvo em: {os.path.abspath(SAIDA)}")


if __name__ == "__main__":
    main()
