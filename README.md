# FlowState - AI App Generator

FlowState is an advanced AI-powered platform that dynamically generates robust, fully functional applications from simple natural language prompts at the speed of thought. 

Instead of generating raw code that requires compiling and debugging, FlowState utilizes a unique **Metadata-Driven Runtime Architecture**. The AI generates structured JSON metadata representing database schemas, API routes, user interfaces, and workflows. This metadata is instantly interpreted by a dynamic runtime to render the application live.

## 🌟 Key Features

- **Instant App Generation:** Type a prompt (e.g., "Build me an inventory tracker") and FlowState builds the app instantly using Google's Gemini 2.5 Flash AI model.
- **Dynamic Runtime:** No compilation steps required to preview apps. The Next.js frontend and NestJS backend dynamically render UIs and APIs directly from the metadata schema.
- **One-Click Export:** Export your generated metadata-driven application into a standalone Git repository (pushed directly to GitHub) for manual extension.
- **Vercel / Railway Deployment:** One-click deployment integrations to instantly host your generated apps.
- **Modern UI/UX:** Built with Tailwind CSS, Framer Motion, and a sleek dark mode design that looks premium right out of the box.

---

## 🏗️ Architecture Diagram

Below is the high-level architecture diagram demonstrating how a user's text prompt becomes a fully functional application:

```mermaid
sequenceDiagram
    participant User
    participant Frontend as Next.js Frontend
    participant Backend as NestJS API
    participant AI as Gemini 2.5 Flash
    participant DB as PostgreSQL / Redis

    User->>Frontend: Enters Prompt ("Build a task tracker")
    Frontend->>Backend: POST /api/generate-schema { prompt }
    Backend->>AI: Send prompt with system instructions
    AI-->>Backend: Returns JSON Metadata (Models, Fields, Workflows)
    Backend->>DB: Stores structured metadata in cache/DB
    Backend-->>Frontend: Returns Project ID

    User->>Frontend: Navigates to App Preview
    Frontend->>Backend: Fetch Metadata schema
    Backend-->>Frontend: Returns schema
    Frontend->>Frontend: Dynamically Renders Tables & Forms

    User->>Frontend: Clicks "Deploy to Vercel" / "Export to GitHub"
    Frontend->>Backend: Trigger Export pipeline
    Backend->>Backend: Generates Prisma schema, API routes, UI code
    Backend-->>User: Provides live URL or GitHub Repo Link
```

---

## 🚀 Tech Stack

### Frontend
- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4, Framer Motion (Animations)
- **State & Forms:** Zustand, React Hook Form, Zod (Validation)
- **Icons:** Lucide React

### Backend
- **Framework:** NestJS 11
- **AI Integration:** Google Generative AI (`@google/generative-ai` using `gemini-2.5-flash`)
- **Database:** PostgreSQL with Prisma ORM
- **Caching & Queues:** Redis (via `ioredis`), BullMQ for background job processing
- **Rate Limiting:** NestJS Throttler

---

## ⚙️ Metadata Schema Structure

The core of FlowState relies on a standardized JSON metadata schema that dictates how the app functions.

```json
{
  "appName": "inventory-tracker",
  "models": [
    {
      "name": "Item",
      "fields": [
        { "name": "name", "type": "string", "isRequired": true },
        { "name": "quantity", "type": "int", "isRequired": true }
      ]
    }
  ],
  "workflows": [
    {
      "name": "Low Stock Alert",
      "trigger": { "type": "onUpdate", "model": "Item" },
      "actions": [{ "type": "sendEmail" }]
    }
  ]
}
```

---

## 🛠️ Setup & Local Development

### 1. Prerequisites
- Node.js (v20+)
- PostgreSQL (Running locally or via Docker)
- Redis (Running locally or via Docker)
- Gemini API Key (with access to Gemini 2.5 Flash)

### 2. Backend Setup
```bash
cd backend
npm install
# Set up environment variables
echo "GEMINI_API_KEY=your_key_here" > .env
echo "DATABASE_URL=postgresql://user:password@localhost:5432/flowstate" >> .env
echo "REDIS_URL=redis://localhost:6379" >> .env

# Run Prisma migrations
npx prisma generate
npx prisma db push

# Start the server (runs on port 4000)
npm run start:dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Start the dev server (runs on port 3000)
npm run dev
```

### 4. Access the Platform
Navigate to `http://localhost:3000` in your browser. Enter a prompt and experience FlowState!

---

## 📁 Repository Structure

- `/backend` - The NestJS API responsible for AI orchestration, metadata parsing, dynamic CRUD endpoints, and code generation/export pipelines.
- `/frontend` - The Next.js web application housing the landing page, dynamic table/form renderers, and project builder UI.
- `/generated-apps` - Local output directory where exported applications are temporarily assembled before being pushed to external providers (like GitHub).
