# Ana Maria Distribuidora — Metas 🎯

Painel SaaS moderno para acompanhamento de metas e performance da Ana Maria Distribuidora.

## Stack

| Tecnologia | Uso |
|---|---|
| **React 18** | UI framework |
| **Vite** | Build tool e dev server |
| **TailwindCSS 3** | Estilização |
| **Firebase** | Auth + Firestore (backend) |
| **Recharts** | Gráficos |
| **React Router 6** | Navegação SPA |
| **Vercel** | Deploy |

## Estrutura de Pastas

```
ana-maria-metas/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx    # Layout principal (sidebar offset)
│   │   │   ├── Sidebar.jsx      # Sidebar colapsável + mobile
│   │   │   └── Navbar.jsx       # Topbar com notificações e user menu
│   │   └── ui/
│   │       ├── MetricCard.jsx   # Card KPI com trend
│   │       ├── GoalCard.jsx     # Card de meta com progresso
│   │       ├── SellersTable.jsx # Tabela de ranking de vendedores
│   │       └── Modal.jsx        # Modal genérico
│   ├── contexts/
│   │   ├── AuthContext.jsx      # Context do Firebase Auth
│   │   └── SidebarContext.jsx   # Context do estado da sidebar
│   ├── hooks/
│   │   └── useFirestore.js      # Hooks para Firestore real-time
│   ├── lib/
│   │   ├── firebase.js          # Inicialização Firebase
│   │   └── utils.js             # Helpers (format, calc, etc.)
│   ├── pages/
│   │   ├── Dashboard.jsx        # Dashboard principal
│   │   ├── Metas.jsx            # CRUD de metas
│   │   ├── Performance.jsx      # Analytics e gráficos
│   │   ├── Vendedores.jsx       # Ranking de vendedores
│   │   ├── Configuracoes.jsx    # Perfil e preferências
│   │   └── Login.jsx            # Autenticação
│   ├── services/
│   │   └── goalsService.js      # Serviço Firestore para metas
│   ├── App.jsx                  # Roteamento principal
│   ├── main.jsx                 # Entry point React
│   └── index.css                # Styles globais + Tailwind
├── .env.example                 # Template de variáveis de ambiente
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

## 🚀 Início Rápido

### 1. Pré-requisitos

Instale o **Node.js** (versão 18+): https://nodejs.org/

### 2. Instalar dependências

```bash
cd ana-maria-metas
npm install
```

### 3. Rodar em desenvolvimento (modo demo, sem Firebase)

```bash
npm run dev
```

O app abre em `http://localhost:5173`. Sem Firebase configurado, roda em **modo demo** com dados mockados.

---

## 🔥 Configurar Firebase

### 1. Criar projeto Firebase

1. Acesse https://console.firebase.google.com
2. Clique em **Adicionar projeto**
3. Ative **Authentication** → Email/Senha
4. Ative **Firestore Database** → Modo de produção

### 2. Obter credenciais

No Firebase Console → Configurações do projeto → Seus apps → Web → copie o `firebaseConfig`.

### 3. Configurar .env.local

```bash
cp .env.example .env.local
```

Edite `.env.local` e preencha com suas credenciais.

### 4. Ativar autenticação no App.jsx

No arquivo `src/App.jsx`, descomente as linhas marcadas com `// DEV MODE`:

```jsx
// Linha ~35: ativar redirecionamento para login
if (!user) return <Navigate to="/login" replace />
```

---

## 📦 Deploy no Vercel

```bash
npm install -g vercel
vercel
```

Configure as variáveis de ambiente no painel do Vercel:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

---

## 📋 Estrutura do Firestore

```
users/{userId}/
  └── goals/{goalId}
        ├── title: string
        ├── description: string
        ├── category: 'faturamento' | 'volume' | 'clientes' | 'margem' | 'outros'
        ├── target: number
        ├── current: number
        ├── deadline: string (ISO date)
        ├── createdAt: Timestamp
        └── updatedAt: Timestamp
```

---

## 🎨 Design System

**Cores principais:**
- Preto: `#0A0A0B` (fundo), `#111113` (sidebar), `#18181B` (cards)
- Vermelho: `#E8001D` (brand)
- Branco: `#FAFAFA` (texto)

**Estilo:** Inspirado em Stripe/Linear — minimalista, dark mode, tipografia Inter.

---

## 📄 Licença

Privado — Ana Maria Distribuidora © 2025
