# Fitur Quiz - SyahStudy AI Learning

## Overview
Fitur quiz interaktif dengan desain **Retro-Academic Arcade** yang menggabungkan estetika game arcade klasik dengan elemen akademik yang playful.

## Fitur Utama

### 🎮 5 Soal Per Mata Kuliah
Quiz menyediakan 5 soal latihan untuk setiap mata kuliah:
- **Pemrograman**: JavaScript fundamentals, async/await, closures, array methods
- **Matematika**: Aljabar, geometri, trigonometri, kalkulus
- **Fisika**: Satuan SI, hukum Newton, energi kinetik
- **Kimia**: Simbol kimia, nomor atom, rumus molekul
- **Biologi**: Organel sel, kromosom, fotosintesis, DNA

### 🎯 Format Pilihan Ganda
- Setiap soal memiliki 4 pilihan jawaban (A, B, C, D)
- Satu jawaban benar per soal
- Feedback visual langsung setelah memilih jawaban

### 🎨 Desain Aesthetic
**Retro-Academic Arcade Theme:**
- **Typography**: Righteous (display) + JetBrains Mono (monospace)
- **Color Palette**: Dark background (#0a0e27) dengan neon accents (pink #ff6b9d, cyan #00d4ff)
- **Animations**: 
  - Card flip entrance
  - Progress bar shimmer effect
  - Option slide-in dengan stagger delay
  - Correct/wrong answer pulse & shake
  - Grid background animation
  - Glowing borders dan shadows

### ✨ Interaksi & Feedback
- **Progress Bar**: Animated dengan gradient glow
- **Answer Feedback**: 
  - ✅ Correct: Green glow dengan pulse animation
  - ❌ Wrong: Red glow dengan shake animation
- **Score Display**: Large animated score dengan gradient text
- **Result Badges**: 🏆 (≥80%), ⭐ (≥60%), 📚 (<60%)

## Cara Menggunakan

1. Pilih mata kuliah dari Subject Selector
2. Klik mode **Quiz** di Mode Selector
3. Baca soal dan pilih jawaban (A/B/C/D)
4. Lihat feedback langsung (benar/salah)
5. Klik "Soal Berikutnya" untuk melanjutkan
6. Setelah 5 soal, lihat hasil akhir
7. Klik "Coba Lagi" untuk mengulang quiz

## Teknologi

- **React**: Component-based UI
- **CSS Animations**: Smooth transitions dan micro-interactions
- **Context API**: State management untuk subject selection
- **Responsive Design**: Mobile-friendly dengan breakpoint 640px

## File Structure

```
src/
├── components/
│   └── study/
│       └── Quiz.jsx          # Main quiz component
├── index.css                  # Quiz styles (retro-arcade theme)
└── context/
    └── StudyContext.jsx       # Subject state management
```

## Customization

### Menambah Soal Baru
Edit `QUIZ_DATA` object di `Quiz.jsx`:

```javascript
const QUIZ_DATA = {
  'NamaMatKul': [
    { 
      q: 'Pertanyaan?', 
      a: 'Jawaban Benar', 
      opts: ['Opsi A', 'Opsi B', 'Jawaban Benar', 'Opsi D'] 
    },
    // ... 4 soal lainnya
  ]
};
```

### Mengubah Warna Theme
Edit CSS variables di `index.css`:

```css
:root {
  --quiz-bg: #0a0e27;        /* Background utama */
  --quiz-accent: #ff6b9d;    /* Accent pink */
  --quiz-glow: #00d4ff;      /* Glow cyan */
  --quiz-success: #00ff88;   /* Correct answer */
  --quiz-error: #ff4757;     /* Wrong answer */
}
```

## Design Philosophy

Desain ini menghindari "AI slop" aesthetics dengan:
- ❌ Tidak menggunakan Inter/Roboto/Arial
- ❌ Tidak menggunakan purple gradient on white
- ❌ Tidak menggunakan layout generic
- ✅ Bold typography choices (Righteous + JetBrains Mono)
- ✅ Distinctive color palette (dark + neon)
- ✅ Rich animations dan micro-interactions
- ✅ Memorable visual identity

---

**Created with**: Retro-Academic Arcade aesthetic philosophy
**Fonts**: Righteous, JetBrains Mono
**Animation**: CSS-only, 60fps smooth
