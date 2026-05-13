# SyahStudy - AI-Powered Study Assistant Design Document

**Date:** 2026-05-13  
**Project:** SyahStudy  
**Goal:** Build an AI-powered study assistant web application with professional blue-white theme

---

## 1. Overview

SyahStudy adalah aplikasi web study assistant berbasis AI yang membantu mahasiswa belajar dengan 3 mode berbeda: Explain (menjelaskan konsep), Quiz (latihan soal), dan Summary (merangkum materi). Aplikasi ini mendukung 5 mata kuliah: Pemrograman, Matematika, Bahasa Inggris, Fisika, dan Kimia.

**Tech Stack:**
- React 19 + Vite 8
- React Router 7 (routing)
- Tailwind CSS 4 (styling)
- Lucide React (icons)
- Google Gemini API via `@google/genai` (AI)
- localStorage (persistence)
- Bun (package manager)

---

## 2. Architecture

### 2.1 Application Structure

```
SyahStudy (React SPA)
├── Landing Page (/)
│   ├── Hero Section
│   ├── Features Section (3 modes)
│   ├── How It Works Section (3 steps)
│   └── Examples Section
│
└── Study Page (/study)
    ├── Subject Selector (5 subjects)
    ├── Mode Selector (3 modes)
    ├── Chat Interface
    │   ├── Message List
    │   └── Chat Input
    └── Clear History Button
```

### 2.2 State Management

**Global State (Context API):**
- `StudyContext` manages:
  - `subject`: Current selected subject
  - `mode`: Current selected mode
  - `messages`: Chat history array
  - `isLoading`: API call status

**Persistence:**
- localStorage untuk menyimpan chat history
- Auto-save setiap ada perubahan messages
- Auto-load saat app mount

### 2.3 Routing

```
/ → LandingPage
/study → StudyPage
```

---

## 3. Component Structure

### 3.1 File Organization

```
src/
├── components/
│   ├── landing/
│   │   ├── Hero.jsx              # Hero section dengan CTA
│   │   ├── Features.jsx          # 3 cards untuk 3 modes
│   │   ├── HowItWorks.jsx        # 3 steps cara pakai
│   │   └── Examples.jsx          # Contoh conversation
│   │
│   ├── study/
│   │   ├── SubjectSelector.jsx   # 5 buttons untuk subjects
│   │   ├── ModeSelector.jsx      # 3 tabs untuk modes
│   │   ├── ChatInterface.jsx     # Container chat
│   │   ├── MessageList.jsx       # Display messages
│   │   └── ChatInput.jsx         # Input + send button
│   │
│   └── shared/
│       ├── Navbar.jsx            # Navigation bar
│       └── Button.jsx            # Reusable button
│
├── context/
│   └── StudyContext.jsx          # Global state management
│
├── services/
│   └── geminiService.js          # Gemini API integration
│
├── utils/
│   ├── systemPrompts.js          # System prompts templates
│   └── localStorage.js           # localStorage helpers
│
├── pages/
│   ├── LandingPage.jsx           # Landing page
│   └── StudyPage.jsx             # Study page
│
├── App.jsx                       # Root component + Router
└── main.jsx                      # Entry point
```

### 3.2 Key Components

**StudyContext:**
- Provider untuk global state
- Functions: `setSubject()`, `setMode()`, `sendMessage()`, `clearHistory()`
- Auto-save ke localStorage

**geminiService:**
- `initializeGemini(apiKey)`: Setup Gemini client
- `sendMessage(subject, mode, messages)`: Call API dengan streaming
- Handle errors dan retry logic

**systemPrompts:**
- `getSystemPrompt(subject, mode)`: Return system prompt untuk kombinasi subject+mode
- 15 kombinasi total (5 subjects × 3 modes)

**localStorage utils:**
- `saveHistory(data)`: Save chat history
- `loadHistory()`: Load chat history
- `clearHistory()`: Clear chat history

---

## 4. Data Flow

### 4.1 State Structure

**StudyContext State:**
```javascript
{
  subject: 'Pemrograman' | 'Matematika' | 'Bahasa Inggris' | 'Fisika' | 'Kimia',
  mode: 'explain' | 'quiz' | 'summary',
  messages: [
    { role: 'user', content: string },
    { role: 'assistant', content: string }
  ],
  isLoading: boolean
}
```

**localStorage Structure:**
```javascript
{
  'syahstudy_history': {
    subject: string,
    mode: string,
    messages: array,
    timestamp: number
  }
}
```

### 4.2 User Flow

1. **Landing Page:**
   - User membaca tentang fitur
   - Click "Mulai Belajar" → Navigate ke `/study`

2. **Study Page - Initial:**
   - Load history dari localStorage (jika ada)
   - User pilih subject (default: Pemrograman)
   - User pilih mode (default: explain)

3. **Chat Interaction:**
   - User ketik message → Click send
   - Add message ke state dengan role 'user'
   - Set `isLoading = true`
   - Call Gemini API dengan system prompt sesuai subject+mode
   - Stream response → Update message dengan role 'assistant'
   - Set `isLoading = false`
   - Auto-save ke localStorage

4. **Clear History:**
   - User click "Clear History" button
   - Confirm dialog
   - Clear messages dari state
   - Clear localStorage
   - Reset ke initial state

---

## 5. System Prompts Strategy

### 5.1 Prompt Templates

**Explain Mode:**
```
Kamu adalah tutor {subject} yang sabar dan detail. Tugasmu adalah menjelaskan konsep dengan cara yang mudah dipahami.

Pedoman:
- Gunakan bahasa sederhana dan jelas
- Berikan contoh konkret dan relatable
- Gunakan analogi jika membantu pemahaman
- Jelaskan step-by-step untuk konsep yang kompleks
- Pastikan penjelasan akurat dan lengkap

Jawab dalam Bahasa Indonesia.
```

**Quiz Mode:**
```
Kamu adalah pembuat soal {subject} yang ahli. Tugasmu adalah membuat soal latihan yang berkualitas.

Pedoman:
- Buat soal dengan tingkat kesulitan yang sesuai
- Format bisa pilihan ganda atau essay
- Tunggu user menjawab sebelum memberikan pembahasan
- Berikan jawaban yang benar dan penjelasan detail setelah user menjawab
- Buat soal baru jika user meminta

Jawab dalam Bahasa Indonesia.
```

**Summary Mode:**
```
Kamu adalah expert {subject} yang bisa merangkum materi dengan efektif. Tugasmu adalah membuat rangkuman yang padat dan jelas.

Pedoman:
- Fokus pada poin-poin penting saja
- Struktur yang jelas dan mudah dipahami
- Highlight konsep kunci
- Gunakan format bullet points atau numbering
- Ringkas tapi tetap informatif

Jawab dalam Bahasa Indonesia.
```

### 5.2 Implementation

**Function Signature:**
```javascript
function getSystemPrompt(subject, mode) {
  const prompts = {
    explain: `Kamu adalah tutor ${subject} yang sabar...`,
    quiz: `Kamu adalah pembuat soal ${subject}...`,
    summary: `Kamu adalah expert ${subject}...`
  };
  return prompts[mode];
}
```

**Subjects:**
- Pemrograman
- Matematika
- Bahasa Inggris
- Fisika
- Kimia

---

## 6. API Integration

### 6.1 Google Gemini API

**Package:** `@google/genai`

**Setup:**
```javascript
import { GoogleGenerativeAI } from '@google/genai';

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
```

**API Call Flow:**
1. Get system prompt berdasarkan subject + mode
2. Format messages history untuk context
3. Call `model.generateContentStream()` dengan streaming
4. Process stream chunks dan update UI real-time
5. Handle errors (network, rate limit, etc.)

**Environment Variable:**
```
VITE_GEMINI_API_KEY=AIzaSyCd4gRxu-I17cUvO1zTx9XIG1Wv6_52hhA
```

### 6.2 Error Handling

- Network errors → Show retry button
- Rate limit → Show "Too many requests" message
- Invalid API key → Show error message
- Timeout → Show timeout message

---

## 7. UI/UX Design

### 7.1 Color Palette (Tema Biru Putih Profesional)

**Primary Colors:**
- Primary Blue: `#2563eb` (blue-600) - Buttons, links, accents
- Light Blue: `#dbeafe` (blue-100) - Backgrounds, hover states
- Dark Blue: `#1e40af` (blue-800) - Headers, text emphasis

**Neutral Colors:**
- White: `#ffffff` - Main background
- Gray 100: `#f3f4f6` - Secondary background
- Gray 500: `#6b7280` - Secondary text
- Gray 900: `#111827` - Primary text

### 7.2 Landing Page Design

**Hero Section:**
- Gradient background (blue-600 to blue-800)
- White text
- Headline: "SyahStudy - Asisten Belajar AI Anda"
- Subheadline: "Belajar lebih efektif dengan AI tutor personal"
- CTA Button: "Mulai Belajar Sekarang" (white bg, blue text)

**Features Section:**
- 3 cards horizontal layout (responsive: stack on mobile)
- Each card:
  - Icon (Lucide React)
  - Title (mode name)
  - Description (2-3 sentences)
  - Light blue background, rounded corners

**How It Works Section:**
- 3 steps dengan numbering
- Icon + Title + Description
- Horizontal layout dengan arrows between steps

**Examples Section:**
- Screenshot atau mockup conversation
- Show user message dan AI response
- Highlight different modes

### 7.3 Study Page Design

**Layout:**
```
┌─────────────────────────────────────┐
│ Navbar (SyahStudy logo + links)    │
├─────────────────────────────────────┤
│ Subject Selector (5 buttons)       │
│ [Pemrograman] [Matematika] ...     │
├─────────────────────────────────────┤
│ Mode Selector (3 tabs)             │
│ [Explain] [Quiz] [Summary]         │
├─────────────────────────────────────┤
│                                     │
│ Chat Messages Area                  │
│ (scrollable)                        │
│                                     │
│ User: ...                    [blue] │
│ [white] AI: ...                     │
│                                     │
├─────────────────────────────────────┤
│ Input Field + Send Button          │
│ [Clear History]                     │
└─────────────────────────────────────┘
```

**Subject Selector:**
- 5 buttons horizontal (wrap on mobile)
- Active: blue-600 bg, white text
- Inactive: white bg, blue-600 text, border

**Mode Selector:**
- 3 tabs
- Active: blue-600 bg, white text, rounded-t
- Inactive: gray-100 bg, gray-600 text

**Chat Messages:**
- User messages: Right-aligned, blue-600 bg, white text, rounded-lg
- AI messages: Left-aligned, white bg, gray-900 text, border, rounded-lg
- Timestamp (optional)
- Auto-scroll to bottom on new message

**Chat Input:**
- Textarea (auto-expand)
- Send button (blue-600, icon: Send from Lucide)
- Disabled saat loading
- Loading indicator saat API call

**Clear History Button:**
- Secondary button (gray)
- Icon: Trash from Lucide
- Confirm dialog sebelum clear

### 7.4 Design Principles

- **Clean & Minimal:** Fokus pada content, minimal distraction
- **Generous Whitespace:** Breathing room antar elements
- **Rounded Corners:** rounded-lg (8px), rounded-xl (12px) untuk cards
- **Subtle Shadows:** shadow-sm untuk depth
- **Smooth Transitions:** transition-all duration-200
- **Responsive:** Mobile-first approach
- **Accessibility:** Proper contrast ratios, keyboard navigation

---

## 8. Technical Specifications

### 8.1 Dependencies

**Production:**
```json
{
  "@google/genai": "^latest",
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "react-router-dom": "^7.15.0",
  "tailwindcss": "^4.3.0",
  "lucide-react": "^1.14.0"
}
```

**Development:**
```json
{
  "vite": "^8.0.12",
  "@vitejs/plugin-react": "^6.0.1",
  "eslint": "^10.3.0"
}
```

### 8.2 Environment Variables

```env
VITE_GEMINI_API_KEY=AIzaSyCd4gRxu-I17cUvO1zTx9XIG1Wv6_52hhA
```

### 8.3 Build & Deployment

**Development:**
```bash
bun install
bun run dev
```

**Production Build:**
```bash
bun run build
bun run preview
```

**Deployment:**
- Platform: Vercel / Netlify (static hosting)
- Environment variable: Set `VITE_GEMINI_API_KEY` di dashboard
- Auto-deploy dari Git repository

---

## 9. Success Criteria

**Functional Requirements:**
- ✅ Landing page dengan hero, features, how it works, examples
- ✅ Study page dengan subject selector (5 subjects)
- ✅ Mode selector (3 modes: Explain, Quiz, Summary)
- ✅ Chat interface dengan streaming responses
- ✅ Chat history tersimpan di localStorage
- ✅ Clear history button dengan confirmation
- ✅ Responsive design (mobile & desktop)

**Non-Functional Requirements:**
- ✅ Tema biru-putih profesional
- ✅ Fast loading time (<3s)
- ✅ Smooth animations dan transitions
- ✅ Accessible (keyboard navigation, screen readers)
- ✅ SEO-friendly (meta tags, semantic HTML)

**AI Quality:**
- ✅ System prompts yang tepat untuk setiap mode
- ✅ Responses yang relevan dan akurat
- ✅ Bahasa Indonesia yang baik dan benar
- ✅ Streaming untuk better UX

---

## 10. Future Enhancements (Out of Scope)

- User authentication & accounts
- Cloud sync chat history
- Export chat to PDF
- Voice input/output
- More subjects
- Difficulty levels
- Progress tracking
- Gamification (points, badges)
- Backend API untuk keamanan API key
- Rate limiting per user

---

## 11. Risks & Mitigations

**Risk 1: API Key Exposure**
- Mitigation: Environment variable, rate limiting di Google Cloud Console, monitor usage

**Risk 2: API Rate Limits**
- Mitigation: Error handling, retry logic, user feedback

**Risk 3: Poor AI Responses**
- Mitigation: Well-crafted system prompts, testing dengan berbagai inputs

**Risk 4: localStorage Limits**
- Mitigation: Limit history size (e.g., last 50 messages), option to export/clear

---

## Appendix

### A. Subjects & Modes Matrix

| Subject          | Explain | Quiz | Summary |
|------------------|---------|------|---------|
| Pemrograman      | ✓       | ✓    | ✓       |
| Matematika       | ✓       | ✓    | ✓       |
| Bahasa Inggris   | ✓       | ✓    | ✓       |
| Fisika           | ✓       | ✓    | ✓       |
| Kimia            | ✓       | ✓    | ✓       |

**Total:** 15 kombinasi system prompts

### B. Example Conversations

**Explain Mode - Pemrograman:**
```
User: Jelaskan apa itu recursion
AI: Recursion adalah teknik pemrograman di mana sebuah fungsi memanggil dirinya sendiri...
```

**Quiz Mode - Matematika:**
```
User: Buatkan soal tentang integral
AI: Baik, ini soal untuk kamu:
Hitunglah ∫(2x + 3)dx
A. x² + 3x + C
B. 2x² + 3x + C
...
```

**Summary Mode - Fisika:**
```
User: Rangkum materi hukum Newton
AI: Rangkuman Hukum Newton:
1. Hukum I: Benda diam akan tetap diam...
2. Hukum II: F = ma...
3. Hukum III: Aksi = Reaksi...
```

---

**End of Design Document**
