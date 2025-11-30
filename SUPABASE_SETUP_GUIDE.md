# Supabase Integration - Step-by-Step Guide

## Step 1: Create the .env.local File
1. In your project root folder (`/Users/haydenbaxter/Desktop/Cursor Project`), create a new file named `.env.local`
2. Open the file in your editor
3. Paste these two lines:
   ```
   VITE_SUPABASE_URL=https://nayshuhrgymzcbkbfevp.supabase.co
   VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
   ```
4. Replace `your-actual-anon-key-here` with your real Supabase anon key (get it from your Supabase dashboard → Settings → API)
5. Save the file

## Step 2: Stop Your Dev Server
1. Go to your terminal where `npm run dev` is running
2. Press `Ctrl+C` (or `Cmd+C` on Mac) to stop the server
3. Wait for it to fully stop (you'll see the prompt return)

## Step 3: Restart the Dev Server
1. In the same terminal, run: `npm run dev`
2. Wait for it to start (you'll see "Local: http://localhost:5173")
3. Keep this terminal open - don't close it

## Step 4: Test the Supabase Connection
1. Open your browser
2. Go to: `http://localhost:5173/test-supabase`
3. Open Developer Tools (Press F12 or right-click → Inspect)
4. Go to the Console tab
5. Look for logs that say:
   - `data: []` (or data with actual records)
   - `error: null`
6. On the page, you should see either:
   - ✅ "Connection Successful!" (green box) - means it works!
   - ❌ An error message (red box) - means check your .env.local file

## Step 5: Verify Your Database Tables Exist
1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Select your project
3. Click "Table Editor" in the left sidebar
4. Verify you have these tables:
   - `wineries` (should exist based on your instructions)
   - `experiences` (might need to create this)
5. If `experiences` doesn't exist, we'll create it in the next step

## Step 6: Create the Experiences Table (if needed)
1. In Supabase dashboard, go to "SQL Editor"
2. Click "New query"
3. Paste this SQL:
   ```sql
   CREATE TABLE IF NOT EXISTS experiences (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     winery_id UUID REFERENCES wineries(id),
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
4. Click "Run" (or press Ctrl+Enter)
5. Verify it says "Success" - the table is now created

## Step 7: Update Your Storage Utility to Use Supabase
1. Open `src/utils/storage.ts` in your editor
2. We'll modify it to save to Supabase instead of localStorage
3. First, let's create a new file for Supabase operations

## Step 8: Create Supabase Data Functions
1. Create a new file: `src/lib/supabaseData.ts`
2. This will handle all database operations
3. We'll write functions to:
   - Save SKUs to `experiences` table
   - Get SKUs from database
   - Update SKUs
   - Delete SKUs

## Step 9: Wire Up Your Content Form to Save to Supabase
1. Open `src/pages/ContentForm.tsx`
2. We'll modify the `handleSubmit` function
3. Instead of `storage.saveSKU()`, we'll call a Supabase insert function
4. This will save your form data to the `experiences` table

## Step 10: Update the Dashboard to Load from Supabase
1. Open `src/pages/Dashboard.tsx`
2. Replace `storage.getSKUs()` with a Supabase query
3. Load SKUs from the database on page load
4. Display them in the dashboard

## Step 11: Update Preview Page to Load from Supabase
1. Open `src/pages/Preview.tsx`
2. Replace localStorage reads with Supabase queries
3. Make sure it loads the SKU data from the database

## Step 12: Update Public SKU Page
1. Open `src/pages/PublicSKU.tsx`
2. Replace `storage.getSKU()` with Supabase query
3. Make sure published SKUs load from the database

## Step 13: Test the Full Flow
1. Go to `http://localhost:5173`
2. Sign up/login (this can still use localStorage for now)
3. Go to Templates → Select Basic template
4. Fill out the Content Form
5. Click "Save & Preview"
6. Check Supabase dashboard → Table Editor → `experiences` table
7. You should see your new record there!
8. Click "Publish" on the preview page
9. Check the database - status should be "published"
10. View the public URL - it should load from Supabase

## Step 14: Add Error Handling
1. Add try/catch blocks around Supabase calls
2. Show user-friendly error messages
3. Handle network errors gracefully

## Step 15: Add Loading States
1. Show loading spinners while data is being saved/loaded
2. Disable buttons during save operations
3. Provide feedback when operations complete

---

## Quick Reference Commands

```bash
# Stop server
Ctrl+C

# Start server
npm run dev

# Test Supabase connection
# Visit: http://localhost:5173/test-supabase
```

## Troubleshooting

- **"Cannot read property of undefined"**: Check your .env.local file has the correct keys
- **"Failed to fetch"**: Check your Supabase URL is correct
- **"relation does not exist"**: Run the SQL to create the experiences table (Step 6)
- **Data not saving**: Check browser console for errors, verify RLS policies in Supabase

