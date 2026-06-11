
---

# HistoBot - AI History Companion

A modern AI-powered chat application focused on historical knowledge and fun facts, built with Next.js, Firebase (Auth + Firestore), and a Python Flask backend powered by Groq LLMs.

---

## Project Structure

```
final-chatbot/
├── client/                          # Next.js frontend
│   ├── app/
│   │   ├── api/
│   │   │   └── chat.js              # API route handler
│   │   ├── auth/
│   │   │   ├── login/page.js
│   │   │   └── signup/page.js
│   │   ├── chat/
│   │   │   ├── layout.js
│   │   │   └── page.js
│   │   ├── globals.css
│   │   └── layout.js
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatList.js
│   │   │   ├── ChatListItem.js
│   │   │   ├── ChatMessages.js
│   │   │   ├── CodeBlock.js
│   │   │   ├── Composer.js
│   │   │   ├── Markdown.js
│   │   │   ├── Message.js
│   │   │   ├── MessageList.js
│   │   │   ├── ModelSwitch.js
│   │   │   ├── ProfileMenu.js
│   │   │   ├── PromptSuggestions.js
│   │   │   ├── Settings.js
│   │   │   ├── Sidebar.js
│   │   │   ├── TopBar.js
│   │   │   ├── VoiceRecordingModal.js      # Vapi.ai is not used
│   │   │   └── Welcome.js
│   │   ├── landing/
│   │   │   ├── FAQ.js
│   │   │   ├── Features.js
│   │   │   ├── Footer.js
│   │   │   ├── Hero.js
│   │   │   ├── HowItWorks.js
│   │   │   ├── Navbar.js
│   │   │   └── Pillars.js
│   │   ├── GlassmorphicUI.js
│   │   └── ModernPreloader.js
│   ├── constants/
│   │   └── predefinedPrompts.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── firebase/
│   │   └── config.js
│   ├── hooks/
│   │   ├── useChat.js
│   │   └── useChats.js
│   ├── public/
│   │   ├── bot.png
│   │   ├── bot1.png
│   │   └── bot2.png
│   ├── services/
│   │   ├── aiservice.js
│   │   └── chatService.js
│   └── middleware.js
└── server/                          # Python Flask backend
    ├── app.py
    └── requirements.txt
```

---

## Tech Stack

### Frontend
- **Next.js** (App Router)
- **Firebase** — Authentication (Email + Google) & Firestore (chat history)
- **TailwindCSS** — Styling
- **Framer Motion** — Animations
- **React Icons**

### Backend
- **Python Flask** — REST API server
- **Groq API** — LLM inference
  - `llama-3.3-70b-versatile` → Pro model (smarter, slower)
  - `llama-3.1-8b-instant` → Lite model (faster, lighter)

---

## Features

### Authentication
- Email/password and Google OAuth sign-in
- Protected routes via Next.js middleware
- User profile management

### Chat Interface
- Real-time streaming chat with AI
- Switch between **Pro** and **Lite** Groq models on the fly
- Glassmorphic UI design
- Predefined prompt suggestions on the welcome screen
- Markdown + code block rendering
- Voice input support via `VoiceRecordingModal`

### Chat Management
- Create and delete chats
- Persistent chat history in Firestore
- Automatic chat title generation
- Search through past chats

### Settings
- Profile management
- Chat history storage toggle
- Account deletion
- Multiple tabs: General, Privacy, Danger Zone

---

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- A Firebase project (Auth + Firestore enabled)
- A Groq API key

---

### 1. Clone the repo

```bash
git clone https://github.com/your-username/final-chatbot.git
cd final-chatbot
```

---

### 2. Setup the Flask backend

```bash
cd server
pip install -r requirements.txt
```

Create a `.env` file inside `server/`:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL_PRO=llama-3.3-70b-versatile
GROQ_MODEL_LITE=llama-3.1-8b-instant
ALLOWED_ORIGINS=http://localhost:3000
FLASK_DEBUG=1
PORT=5000
```

Start the server:

```bash
python app.py
```

The Flask API will run at `http://localhost:5000`.

---

### 3. Setup the Next.js frontend

```bash
cd client
npm install
```

Create a `.env` file inside `client/`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

The app will run at `http://localhost:3000`.

---

### 4. Run both together (Windows)

A convenience script is included at the project root:

```bash
run_dev.bat
```

This starts both the Flask backend and Next.js frontend in parallel.

---

## AI Models

Both models run on **Groq** and are accessed through the Flask backend at `NEXT_PUBLIC_API_URL`. The frontend lets users switch models without reloading.

| Model | ID | Best For |
|---|---|---|
| Pro | `llama-3.3-70b-versatile` | Detailed historical explanations |
| Lite | `llama-3.1-8b-instant` | Quick facts and fast responses |

---

## Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---
