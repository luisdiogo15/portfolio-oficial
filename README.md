# Luís Diogo · Portefólio

Portefólio pessoal onde apresento os meus projetos e o meu percurso em Engenharia Informática. O site combina uma interface em **Next.js** com uma API em **FastAPI** para o formulário de contacto.

**[Abrir o portefólio](https://portfolio-oficial-three.vercel.app)** · [GitHub do autor](https://github.com/luisdiogo15)

## Como está montado

| Parte | Tecnologias | Código |
| --- | --- | --- |
| Site | Next.js, React, TypeScript e Tailwind CSS | [app/](app/) |
| Conteúdos | Textos, projetos e ligações num ficheiro central | [app/data/siteContent.ts](app/data/siteContent.ts) |
| API de contacto | FastAPI, Pydantic e Resend | [backend/main.py](backend/main.py) |

O navegador envia o formulário para a API, que valida os dados e pede à Resend para entregar a mensagem. A chave da Resend fica no servidor. O projeto não usa base de dados.

## Executar localmente

### Site

Na raiz do repositório, com Node.js e npm instalados:

~~~sh
npm ci
npm run dev -- --webpack
~~~

Abre [localhost:3000](http://localhost:3000). Para ver as páginas do portefólio não precisas de iniciar a API. Para testar o formulário, segue também o passo abaixo.

### API de contacto

Num segundo terminal, a partir da raiz do repositório:

~~~sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn main:app --reload --port 8000
~~~

O comando de ativação acima é para macOS/Linux. Confirma que a API está a responder com `curl http://localhost:8000/health`. A resposta esperada é `{"status":"ok"}`. Este teste verifica a API, não o envio de email.

| Variável | Onde configurar | Para que serve |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Frontend, no ambiente ou em `.env.local` | URL da API; o valor local por omissão é `http://localhost:8000`. |
| `BACKEND_CORS_ORIGINS` | Ambiente do backend | Origens autorizadas, separadas por vírgulas. Por omissão, `http://localhost:3000`. |
| `RESEND_API_KEY` | Apenas no ambiente do backend | Chave necessária para enviar mensagens. |
| `CONTACT_TO_EMAIL` | Ambiente do backend | Endereço que recebe as mensagens do formulário. |

Define as variáveis do backend antes de arrancar ou reiniciar a API. Não guardes a chave no Git.

## Publicar

1. **Render:** cria um serviço Python com `backend` como diretório raiz. Usa `pip install -r requirements.txt` como comando de build e `uvicorn main:app --host 0.0.0.0 --port $PORT` para arrancar. Configura as variáveis do backend no serviço.
2. **Vercel:** importa o repositório como Next.js e define `NEXT_PUBLIC_API_BASE_URL` com o endereço HTTPS do backend.
3. **Ligação entre os dois:** põe a origem final do site na Vercel em `BACKEND_CORS_ORIGINS` no Render. Confirma `GET /health` antes de testar o formulário.

`POST /contact` recebe os campos `nome`, `email` e `mensagem`. O envio real depende das credenciais e permissões da conta Resend.
