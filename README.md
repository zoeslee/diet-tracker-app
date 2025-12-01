# Diet Tracker Web App

A full-featured diet tracking application built with Next.js and Supabase. Track your meals, supplements, and daily nutrition goals with powerful analytics.

## Features

- User authentication (signup/login)
- Meal logging with detailed nutritional information (calories, protein, carbs, fats)
- Supplement tracking with dosage and frequency
- Daily goal setting and progress tracking
- Analytics dashboard with charts showing:
  - Daily calorie trends
  - Macronutrient breakdown over time
  - Supplement tracking statistics

## Tech Stack

- **Frontend**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL database + Authentication)
- **Charts**: Recharts
- **Deployment**: Vercel-ready

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and create a new account if you don't have one
2. Create a new project
3. Wait for the project to finish setting up

### 2. Set Up the Database

1. In your Supabase project dashboard, go to the SQL Editor
2. Copy the contents of `supabase/schema.sql` from this project
3. Paste and run the SQL in the Supabase SQL Editor
4. This will create all the necessary tables, policies, and triggers

### 3. Configure Environment Variables

1. In your Supabase project dashboard, go to Settings > API
2. Copy your project URL and anon/public key
3. Update the `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

## Usage

1. **Sign Up**: Create a new account on the signup page
2. **Set Goals**: Navigate to the goals page to set your daily calorie and macro targets
3. **Log Meals**: Add meals throughout the day with nutritional information
4. **Track Supplements**: Log your supplements with dosage and frequency
5. **View Analytics**: Check the analytics page to see your progress over the last 7 days

## Project Structure

```
diet-app/
├── src/
│   ├── app/                    # Next.js app router pages
│   │   ├── auth/              # Authentication actions
│   │   ├── dashboard/         # Main dashboard and sub-pages
│   │   ├── login/             # Login page
│   │   └── signup/            # Signup page
│   └── components/            # React components
│       ├── AddMealForm.tsx
│       ├── MealList.tsx
│       ├── AddSupplementForm.tsx
│       ├── CalorieChart.tsx
│       └── MacroChart.tsx
├── lib/
│   ├── supabase/              # Supabase client utilities
│   └── types/                 # TypeScript type definitions
├── supabase/
│   └── schema.sql             # Database schema
└── middleware.ts              # Auth middleware

```

## Database Schema

The app uses four main tables:

- **profiles**: User profile information
- **meals**: Meal logs with nutritional data
- **supplements**: Supplement tracking logs
- **daily_goals**: User-defined daily nutritional targets

All tables include Row Level Security (RLS) policies to ensure users can only access their own data.

## Deploy on Vercel

The easiest way to deploy this app is to use the [Vercel Platform](https://vercel.com/new):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the project to Vercel
3. Add your environment variables in the Vercel project settings
4. Deploy

## Future Enhancements

- Food database integration for easier meal logging
- Barcode scanning for packaged foods
- Meal templates and favorites
- Weekly/monthly analytics reports
- Export data to CSV
- Dark mode support
- Mobile app (React Native)
