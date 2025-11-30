# Quick Setup - Just 3 Steps!

I've done all the code changes for you. You just need to:

## ✅ Step 1: Create .env.local File
1. In your project root, create a file named `.env.local`
2. Add these two lines (replace with your actual anon key):
   ```
   VITE_SUPABASE_URL=https://nayshuhrgymzcbkbfevp.supabase.co
   VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
   ```
3. Save the file

## ✅ Step 2: Create the Database Table
1. Go to https://supabase.com/dashboard
2. Select your project
3. Click "SQL Editor" in the left sidebar
4. Click "New query"
5. Paste this SQL and click "Run":
   ```sql
   CREATE TABLE IF NOT EXISTS experiences (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     winery_id UUID REFERENCES wineries(id),
     user_id TEXT,
     name TEXT NOT NULL,
     description TEXT,
     template TEXT NOT NULL,
     content JSONB DEFAULT '{}',
     status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
     slug TEXT UNIQUE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

## ✅ Step 3: Restart Your Server
1. Stop your dev server (Ctrl+C or Cmd+C)
2. Start it again: `npm run dev`
3. Done! 🎉

---

## Test It Out
1. Go to http://localhost:5173
2. Sign up/login
3. Create a new experience
4. Fill out the form and save
5. Check Supabase dashboard → Table Editor → `experiences` table
6. You should see your data there!

---

## What I Changed
✅ ContentForm.tsx - Now saves to Supabase  
✅ Dashboard.tsx - Now loads from Supabase  
✅ Preview.tsx - Now loads from Supabase and publishes to Supabase  
✅ PublicSKU.tsx - Now loads from Supabase  
✅ Added error handling and loading states  
✅ All async/await properly implemented  

Everything is ready to go!

