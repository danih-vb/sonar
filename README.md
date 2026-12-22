# Sonar

Planner de pré-farm da Pingmo (Genshin Impact). App web instalável, e também dá para gerar um APK.

## Publicar com GitHub Pages (o jeito mais fácil)

1. Crie um repositório no GitHub (público, para o Pages ser grátis) e envie esta pasta inteira.
2. No repositório: Settings > Pages > Build and deployment > Source: **GitHub Actions**.
3. Faça um push na branch `main`. O workflow "Publicar no GitHub Pages" roda sozinho.
4. O endereço fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
5. Abra no Chrome do Android: menu (três pontinhos) > **Instalar app**. Funciona offline depois da primeira abertura.

## Gerar um APK

1. Aba **Actions** > "Gerar APK" > **Run workflow**.
2. Quando terminar, baixe o artifact **sonar-apk** (um zip com `app-debug.apk`).
3. Instale no celular e permita "fontes desconhecidas" quando o Android pedir.

O APK é de debug (assinado com a chave de debug). Instala normalmente, mas não serve para a Play Store.
O ícone do APK vem de `assets/icon-only.png` (1024x1024). Troque pelo seu.

## Ícones

- Ícone do app: troque `web/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e `assets/icon-only.png`.
- Ícones dos itens: coloque em `web/icons/items/`. Os nomes estão em `web/icons/items/LEIA-ME.txt`.
