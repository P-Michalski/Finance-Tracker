# Finance Tracker

_**(WORK - IN - PROGRESS)**_

## Setup

1. Clone the repository

2. Install dependencies:

   ```bash
   npm install
   ```

3. **Setup Supabase Database:**

   - Create a new project at https://supabase.com/dashboard
   - Run the following SQL in Supabase SQL Editor to create required tables:

   ```sql
   -- Enable UUID extension
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

   -- Create transaction_type enum
   CREATE TYPE transaction_type AS ENUM ('income', 'expense');

   -- Planners table
   CREATE TABLE public.planners (
     id UUID NOT NULL DEFAULT gen_random_uuid(),
     created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
     name TEXT NOT NULL,
     owner_id TEXT NOT NULL DEFAULT (auth.jwt() ->> 'sub'::TEXT),
     budget NUMERIC NULL,
     currency TEXT NULL,
     CONSTRAINT planner_pkey PRIMARY KEY (id)
   );

   -- Planner Members table (for shared planners)
   CREATE TABLE public.planner_members (
     planner_id UUID NOT NULL,
     user_id TEXT NOT NULL DEFAULT (auth.jwt() ->> 'sub'::TEXT),
     CONSTRAINT planner_members_planner_id_fkey FOREIGN KEY (planner_id)
       REFERENCES planners(id) ON DELETE CASCADE
   );

   -- Categories table
   CREATE TABLE public.categories (
     id UUID NOT NULL DEFAULT gen_random_uuid(),
     name TEXT NOT NULL,
     color VARCHAR NULL DEFAULT '#3B82F6',
     planner_id UUID NULL,
     CONSTRAINT categories_pkey PRIMARY KEY (id),
     CONSTRAINT categories_planner_id_fkey FOREIGN KEY (planner_id)
       REFERENCES planners(id) ON DELETE CASCADE
   );

   -- Transactions table
   CREATE TABLE public.transactions (
     id UUID NOT NULL DEFAULT gen_random_uuid(),
     created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
     planner_id UUID NULL,
     category_id UUID NULL,
     amount NUMERIC NULL,
     description TEXT NULL,
     type transaction_type NOT NULL DEFAULT 'expense',
     CONSTRAINT transactions_pkey PRIMARY KEY (id),
     CONSTRAINT transactions_category_id_fkey FOREIGN KEY (category_id)
       REFERENCES categories(id) ON DELETE CASCADE,
     CONSTRAINT transactions_planner_id_fkey FOREIGN KEY (planner_id)
       REFERENCES planners(id) ON DELETE CASCADE
   );

   -- Enable Row Level Security
   ALTER TABLE planners ENABLE ROW LEVEL SECURITY;
   ALTER TABLE planner_members ENABLE ROW LEVEL SECURITY;
   ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
   ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

   -- RLS Policies for planners (owner + members can access)
   CREATE POLICY "Users can view own planners" ON planners
     FOR SELECT USING (
       owner_id = (auth.jwt() ->> 'sub') OR
       id IN (SELECT planner_id FROM planner_members WHERE user_id = (auth.jwt() ->> 'sub'))
     );
   CREATE POLICY "Users can insert own planners" ON planners
     FOR INSERT WITH CHECK (owner_id = (auth.jwt() ->> 'sub'));
   CREATE POLICY "Owners can update planners" ON planners
     FOR UPDATE USING (owner_id = (auth.jwt() ->> 'sub'));
   CREATE POLICY "Owners can delete planners" ON planners
     FOR DELETE USING (owner_id = (auth.jwt() ->> 'sub'));

   -- RLS Policies for planner_members
   CREATE POLICY "Members can view planner members" ON planner_members
     FOR SELECT USING (
       planner_id IN (
         SELECT id FROM planners WHERE owner_id = (auth.jwt() ->> 'sub')
       ) OR user_id = (auth.jwt() ->> 'sub')
     );
   CREATE POLICY "Owners can manage members" ON planner_members
     FOR ALL USING (
       planner_id IN (
         SELECT id FROM planners WHERE owner_id = (auth.jwt() ->> 'sub')
       )
     );

   -- RLS Policies for categories
   CREATE POLICY "Users can view categories" ON categories
     FOR SELECT USING (
       planner_id IN (
         SELECT id FROM planners WHERE
           owner_id = (auth.jwt() ->> 'sub') OR
           id IN (SELECT planner_id FROM planner_members WHERE user_id = (auth.jwt() ->> 'sub'))
       )
     );
   CREATE POLICY "Users can manage categories" ON categories
     FOR ALL USING (
       planner_id IN (
         SELECT id FROM planners WHERE
           owner_id = (auth.jwt() ->> 'sub') OR
           id IN (SELECT planner_id FROM planner_members WHERE user_id = (auth.jwt() ->> 'sub'))
       )
     );

   -- RLS Policies for transactions
   CREATE POLICY "Users can view transactions" ON transactions
     FOR SELECT USING (
       planner_id IN (
         SELECT id FROM planners WHERE
           owner_id = (auth.jwt() ->> 'sub') OR
           id IN (SELECT planner_id FROM planner_members WHERE user_id = (auth.jwt() ->> 'sub'))
       )
     );
   CREATE POLICY "Users can manage transactions" ON transactions
     FOR ALL USING (
       planner_id IN (
         SELECT id FROM planners WHERE
           owner_id = (auth.jwt() ->> 'sub') OR
           id IN (SELECT planner_id FROM planner_members WHERE user_id = (auth.jwt() ->> 'sub'))
       )
     );
   ```

4. **Setup Clerk Authentication:**

   - Create an account at https://dashboard.clerk.com
   - Create a new application
   - Copy the Publishable Key

5. Create `.env` file in root directory:

   ```bash
   cp .env.example .env
   ```

6. Fill in your credentials in `.env`:

   - `VITE_CLERK_PUBLISHABLE_KEY` from Clerk Dashboard
   - `VITE_SUPABASE_URL` from Supabase Project Settings → API
   - `VITE_SUPABASE_ANON_KEY` from Supabase Project Settings → API

7. Run the app:
   ```bash
   npm run dev
   ```

## Environment Variables

- `VITE_CLERK_PUBLISHABLE_KEY` - Clerk publishable key
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anon/public key

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
