# Projekt: Aplikacja do Śledzenia i Planowania Wydatków

## 🎯 Cel projektu

Aplikacja ma służyć do monitorowania i planowania wydatków w prosty i
intuicyjny sposób. Użytkownicy (np. para) mogą tworzyć wspólne „planery
finansowe" i zarządzać nimi, obserwując wydatki, dochody i budżety.

------------------------------------------------------------------------

## 🏗️ Technologie

-   **Frontend**: Vite + React + TypeScript
-   **UI**: styled-components + shadcn/ui (komponenty gotowe)
-   **State Management**: react-redux + redux-saga
-   **Backend / Baza**: Supabase (PostgreSQL, RLS, Auth)
-   **Auth**: Clerk (obsługa logowania, integracja z Supabase)
-   **Hosting**: Vercel / Netlify dla frontendu, Supabase w chmurze

------------------------------------------------------------------------

## 🔑 Funkcjonalności MVP

1.  **Rejestracja i logowanie (Clerk)**
    -   Logowanie mail + Google
    -   Powiązanie konta użytkownika z Supabase
2.  **Tworzenie i zarządzanie planerami**
    -   Każdy użytkownik może stworzyć planer (np. „Domowy", „Wakacje")
    -   Możliwość zaproszenia innego użytkownika (np. partnera) do
        współdzielenia planera
3.  **Kategorie i transakcje**
    -   Dodawanie wydatków i przychodów z kategorią, kwotą, datą, opisem
    -   Kategorie domyślne + możliwość dodawania własnych
4.  **Dashboard**
    -   Podsumowanie: całkowite wydatki, przychody, saldo
    -   Wykres kołowy wydatków według kategorii
    -   Historia transakcji
5.  **Synchronizacja w czasie rzeczywistym**
    -   Supabase `realtime` → wspólne edytowanie planera
6.  **Bezpieczeństwo**
    -   RLS (Row-Level Security) → dostęp tylko dla właściciela i
        współdzielących planer

------------------------------------------------------------------------

## 📦 Struktura danych w Supabase

### Tabele

-   **users**
    -   `id` (uuid, PK, = Clerk user_id)
    -   `email`
    -   `created_at`
-   **planners**
    -   `id` (uuid, PK)
    -   `name` (string)
    -   `owner_id` (FK → users.id)
    -   `created_at`
-   **planner_members**
    -   `planner_id` (FK → planners.id)
    -   `user_id` (FK → users.id)
    -   `role` (enum: owner, member)
-   **categories**
    -   `id` (uuid, PK)
    -   `planner_id` (FK → planners.id)
    -   `name` (string)
-   **transactions**
    -   `id` (uuid, PK)
    -   `planner_id` (FK → planners.id)
    -   `category_id` (FK → categories.id)
    -   `amount` (numeric)
    -   `type` (enum: expense, income)
    -   `description` (string)
    -   `created_at`

### RLS (Row Level Security)

-   Użytkownik widzi tylko planery, do których należy (w
    planner_members)
-   Transakcje i kategorie widoczne tylko w ramach planera

------------------------------------------------------------------------

## 🖼️ Layout UI

### Ekrany

1.  **Login / Register (Clerk)**
    -   Ekran startowy z logowaniem Google / email
2.  **Dashboard (Planner Overview)**
    -   Górny panel: nazwa planera, przełącznik plannerów
    -   Lewy panel: kategorie, menu
    -   Główna sekcja: wykres wydatków, suma wydatków/przychodów, saldo
    -   Dolna sekcja: lista transakcji z możliwością filtrowania
3.  **Dodawanie transakcji**
    -   Formularz: kwota, typ (wydatek / przychód), kategoria, opis,
        data
    -   UI modal z shadcn/ui
4.  **Zarządzanie plannerami**
    -   Tworzenie nowego planera
    -   Zapraszanie partnera przez email (Clerk id + wpis do
        planner_members)
5.  **Profil użytkownika**
    -   Dane konta (z Clerk)
    -   Lista zaproszeń do planerów

------------------------------------------------------------------------

## 🔄 Flow aplikacji

1.  Użytkownik rejestruje się przez Clerk → tworzy się rekord w `users`
    w Supabase
2.  Użytkownik tworzy **planer** → staje się jego właścicielem
3.  Może dodać transakcje i kategorie
4.  Może zaprosić partnera → dodanie rekordu do `planner_members`
5.  Partner akceptuje zaproszenie → widzi dane planera w dashboardzie
6.  Obaj użytkownicy widzą wspólne transakcje w czasie rzeczywistym

------------------------------------------------------------------------

## ✅ Podsumowanie

-   Aplikacja to narzędzie do zarządzania finansami dla par i osób
    indywidualnych
-   Technologie: **React (Redux + Saga), Supabase, Clerk, shadcn/ui**
-   Logika dostępu: Supabase RLS + integracja z Clerk
-   Layout: prosty, intuicyjny dashboard z wykresami i listą transakcji
