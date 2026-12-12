# BlueprintAI — AI-Powered Wireframe to Code Converter

## Overview
BlueprintAI is a full-stack AI app that turns wireframe images into **React + Tailwind CSS components**. Upload a wireframe, describe the page, pick an AI model, and the generated code streams into a live in-browser editor with an instant preview. It is built on **Next.js**, uses **OpenRouter.ai** for multi-model code generation, **Firebase Authentication** for Google sign-in, and **NeonDB (Postgres)** for users, credits and saved designs, including the compressed wireframe images. Every service runs on its free tier, and no credit card is needed.

---

## Features
- **Convert wireframes into React + Tailwind CSS components** from an image plus a short description
- **Multiple AI models** via OpenRouter: Meta Muse Ember 1.1 and NVIDIA Nemotron 3 Nano Omni (free, vision-capable models), with automatic fallback when one is busy
- **Live code editor and preview** powered by Sandpack, with code streamed in as it is generated. Preview on desktop, tablet and mobile sizes
- **Request changes** in plain English, or **edit the code yourself** and save it
- **Regenerate** a design from the wireframe at any time
- **Download** a design as a React component (`App.jsx`) or a single HTML file that opens in any browser
- **Google sign-in** with Firebase Authentication
- **Daily free credits**: credits refill to 3 every day. Each new design and each requested change uses one; regenerating is free
- **Design history**: every wireframe and its code is saved to your account, and can be deleted

---

## Tech Stack
- **Framework:** Next.js 15 (App Router), React, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **AI:** OpenRouter.ai (OpenAI-compatible API) with streaming responses
- **Auth:** Firebase Authentication (Google OAuth)
- **Database:** NeonDB (serverless Postgres) with Drizzle ORM. Wireframes are compressed in the browser and stored alongside each design.
- **Editor:** Sandpack (CodeSandbox) for live editing and preview

---

## Table of Contents
- [Setup Instructions](#setup-instructions)
- [Usage Guide](#usage-guide)
- [Contributing](#contributing)
- [License](#license)

---

## Setup Instructions
1. **Clone the repository**
   ```sh
   git clone https://github.com/Realmer01/BluePrint-AI
   cd BluePrint-AI
   ```
2. **Install dependencies**
   ```sh
   npm install
   ```
3. **Create your environment file**

   Copy `.env.example` to `.env.local` and fill in the values:
   ```sh
   cp .env.example .env.local
   ```

   | Variable | Where to get it |
   |---|---|
   | `NEXT_PUBLIC_FIREBASE_*` | Firebase Console → Project settings → Your apps → Web app config |
   | `NEON_DB_CONNECTION_STRING` | Neon Console → your project → Connection string (server-only, never sent to the browser) |
   | `OPENROUTER_AI_API_KEY` | [openrouter.ai/keys](https://openrouter.ai/keys) |
   | `NEXT_PUBLIC_ENABLE_TEST_LOGIN` | Optional. `true` turns on `/test-login` (see below). Leave `false` in production |
   | `TEST_LOGIN_EMAILS` | Optional. Comma-separated email/password test accounts the API accepts (see below) |

   `OPENROUTER_AI_API_KEY` must be set for `npm run build` to succeed. The app uses OpenRouter's free (`:free`) models, so no credit is needed, but free models are limited to about 50 requests per day.

4. **Set up Firebase**
   - Create a Firebase project and register a **Web app**
   - **Authentication** → Sign-in method → enable **Google**
   - The free Spark plan is enough. Firebase Storage is not used, so no billing account is needed.
   - When deploying, add your domain under Authentication → Settings → **Authorized domains**

5. **Create the database tables**

   Pushes the Drizzle schema in `configs/schema.ts` to your Neon database:
   ```sh
   npx drizzle-kit push
   ```

6. **Run the development server**
   ```sh
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

7. **Optional: test sign-in for automated browsers**

   Automated test browsers can't complete the Google popup. To let them in, enable **Email/Password** under Firebase Authentication → Sign-in method, add a test user under **Users**, set `NEXT_PUBLIC_ENABLE_TEST_LOGIN=true`, and add the test user's email to `TEST_LOGIN_EMAILS`. Then `/test-login` shows an email/password form that signs in and goes to `/dashboard`. With the flag unset or `false`, `/test-login` returns 404. The flag is read at build time, so restart `npm run dev` or redeploy after changing it.

   Once Email/Password is enabled, anyone can create an account through Firebase's public API, so the server only accepts email/password accounts listed in `TEST_LOGIN_EMAILS`. Google accounts are not affected. On Vercel, set both variables for the deployment you test (ideally Preview only) and redeploy.

   Test runs use credits too. To give an account more, run `npm run add-credits -- <email> [credits]` (default 10). It updates the database in `.env.local`, and the account must have signed in once. The daily refill never lowers a balance above 3.

---

## Usage Guide
1. **Sign in** with Google from the home page.
2. **Upload a wireframe** image on the Workspace page.
3. **Pick an AI model** and **describe your page**.
4. Click **Convert to Code**. This uses one credit.
5. Watch the code **stream into the editor**, then check the **live preview** on desktop, tablet and mobile sizes.
6. Describe tweaks under **Request Changes** (one credit each), or edit the code and click **Save changes**.
7. Click **Regenerate Code** to start over from the same wireframe (free).
8. **Copy** the code, or **Download** it as `App.jsx` or a standalone HTML file.
9. Find all your past wireframes and their code on the **Design** page, and your remaining balance on **Credits**.

---

## Contributing
Contributions are welcome! Feel free to fork the repo, create a feature branch, and submit a pull request.

---

## License
This project is licensed under the **MIT License** (see [LICENSE](LICENSE)). Feel free to use, modify, and distribute it.

---

###  What I have learned about:
✅ Convert wireframes into React + Tailwind CSS components effortlessly  
✅ Implement TypeScript for type safety and scalability   
✅ Use Firebase for authentication, and NeonDB with Drizzle ORM for data   
✅ Integrate OpenRouter.ai for multi-model AI code generation with streaming   
✅ Build a live in-browser code editor and preview with Sandpack   
✅ Optimize UI/UX with Tailwind CSS styling   

---
