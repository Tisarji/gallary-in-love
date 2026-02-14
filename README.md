# Our Love Gallery 💖
<img width="1165" height="591" alt="image" src="https://github.com/user-attachments/assets/e640d9fa-c68f-4f69-b780-0d0443383db7" />

A romantic, interactive memory gallery web application built for Valentine's Day.

This project is a personal space to cherish memories, designed with a **"Simple, Luxurious, and Sweet"** aesthetic. It's fully responsive, optimized for mobile viewing, and features beautiful glassmorphism effects and smooth animations.

## ✨ Features

- **Premium Design**:
  - **Glassmorphism**: Elegant frosted glass cards with soft shadows.
  - **Animated Background**: A calming, moving mesh gradient.
  - **Typography**: Custom font pairing with **DM Serif Display** (Headings) & **Outfit** (Body), plus full **Thai Language Support** using **Chonburi** & **Prompt**.
  - **Decorations**: Minimal floating flowers and subtle floral accents.

- **Immersive Experience**:
  - **Mobile-First**: Designed to look perfect on smartphones.
  - **Multimedia Support**: Display photos (JPG, PNG) and videos (MP4, MOV) seamlessly. Videos autoplay like GIFs.
  - **Interactive Modal**: Click any memory card to open a full-screen view with a large image/video gallery and scrollable story text.
  - **Clean UI**: Minimalist timeline with no distractions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [Ant Design 5](https://ant.design/)
- **Language**: TypeScript
- **Icons**: Ant Design Icons

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/gallary-in-love.git
    cd gallary-in-love/project
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 How to Add Memories

This gallery is designed to be easily customizable.

### 1. Add Your Media
Place your photos and videos inside the `public/memories/` folder. It's recommended to organize them by date or event:

```
public/
  memories/
    01-May-2025/
      photo1.jpg
      video1.mov
    02-Jun-2025/
      ...
```

### 2. Update the Data
Open `app/data/memories.ts` and add a new entry to the `memories` array:

```typescript
{
  month: "MonthName",
  year: 2025,
  media: [
    { type: 'image', path: "/memories/FOLDER_NAME/image.jpg" },
    { type: 'video', path: "/memories/FOLDER_NAME/video.mov" } // Videos will auto-play
  ],
  description: "Write your sweet message here... (Supports Thai! 🇹🇭)",
},
```

### 3. Build for Production
To create an optimized build for deployment:

```bash
npm run build
npm start
```

## 🎨 Customization Tips

- **Colors**: The primary teal theme is defined in `globals.css` and `tailwind.config.ts`.
- **Fonts**: Font configurations are in `app/layout.tsx`.
- **Animations**: CSS animations for the background and flowers are in `globals.css`.

---

Made with ❤️ for You.
