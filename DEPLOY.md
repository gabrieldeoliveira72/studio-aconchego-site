# Como Hospedar o Site do Studio Aconchego

A maneira mais fácil e gratuita de hospedar este site (que usa React e Vite) é usando a **Vercel**.

## Passo a Passo

### 1. Crie um Repositório no GitHub
1. Vá para [github.com/new](https://github.com/new).
2. Crie um novo repositório (ex: `studio-aconchego-site`).
3. No seu terminal, envie o código para lá:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/studio-aconchego-site.git
   git push -u origin main
   ```

### 2. Conecte na Vercel
1. Acesse [vercel.com](https://vercel.com) e faça login com seu GitHub.
2. Clique em **"Add New..."** -> **"Project"**.
3. Selecione o repositório `studio-aconchego-site` que você acabou de criar.
4. Clique em **"Import"**.

### 3. Configure e Publique
1. A Vercel detecta automaticamente que é um projeto **Vite**.
2. Não precisa mudar nenhuma configuração.
3. Clique em **"Deploy"**.

Em cerca de 1 minuto, seu site estará no ar com um link como `studio-aconchego-site.vercel.app`.

## Alternativa: Netlify
O processo no [Netlify](https://www.netlify.com/) é muito parecido:
1. Login com GitHub.
2. "Add new site" -> "Import an existing project".
3. Escolha o repositório e clique em "Deploy".
