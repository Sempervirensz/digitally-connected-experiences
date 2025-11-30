# Exact Steps to Integrate Supabase - Follow These in Order

## ✅ Step 1: Create .env.local File
**Location:** Root folder of your project

1. Open your project in Cursor/VS Code
2. In the root folder (`/Users/haydenbaxter/Desktop/Cursor Project`), create a new file
3. Name it exactly: `.env.local` (with the dot at the beginning)
4. Open the file and paste this:
   ```
   VITE_SUPABASE_URL=https://nayshuhrgymzcbkbfevp.supabase.co
   VITE_SUPABASE_ANON_KEY=paste-your-actual-key-here
   ```
5. Replace `paste-your-actual-key-here` with your real Supabase anon key
   - Get it from: Supabase Dashboard → Your Project → Settings → API → anon/public key
6. Save the file (Cmd+S or Ctrl+S)

## ✅ Step 2: Stop Your Dev Server
1. Find the terminal window where `npm run dev` is running
2. Click in that terminal window to focus it
3. Press `Ctrl+C` (Windows/Linux) or `Cmd+C` (Mac)
4. Wait until you see the command prompt return (the server has stopped)
5. Don't close the terminal - you'll use it again

## ✅ Step 3: Restart the Dev Server
1. In the same terminal window, type: `npm run dev`
2. Press Enter
3. Wait for the message: `Local: http://localhost:5173`
4. The server is now running with your new environment variables loaded

## ✅ Step 4: Test Supabase Connection
1. Open your web browser
2. Go to: `http://localhost:5173/test-supabase`
3. Open Developer Tools:
   - **Mac:** Press `Cmd+Option+I` or right-click → Inspect
   - **Windows/Linux:** Press `F12` or right-click → Inspect
4. Click the "Console" tab in Developer Tools
5. Look for these messages:
   - `data: []` (or an array with data)
   - `error: null`
6. On the webpage, check:
   - ✅ Green box = Connection successful!
   - ❌ Red box = Check your .env.local file and restart server

## ✅ Step 5: Check Your Supabase Database Tables
1. Go to https://supabase.com/dashboard in your browser
2. Log in if needed
3. Click on your project (the one with URL `nayshuhrgymzcbkbfevp`)
4. In the left sidebar, click "Table Editor"
5. Look for these tables:
   - `wineries` (should already exist)
   - `experiences` (might not exist yet - that's okay)

## ✅ Step 6: Create the Experiences Table
1. Still in Supabase dashboard, click "SQL Editor" in the left sidebar
2. Click the "New query" button (top right)
3. You'll see a code editor - delete any existing text
4. Copy and paste this entire SQL block:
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
5. Click the "Run" button (or press `Ctrl+Enter` / `Cmd+Enter`)
6. Wait for "Success" message at the bottom
7. Go back to "Table Editor" - you should now see the `experiences` table

## ✅ Step 7: Verify Supabase Files Are Created
**Check these files exist in your project:**
1. `src/lib/supabaseClient.ts` - Should exist (I created it)
2. `src/lib/supabaseData.ts` - Should exist (I created it)
3. `src/pages/TestSupabase.tsx` - Should exist (I created it)

**If any are missing, let me know and I'll recreate them.**

## ✅ Step 8: Update ContentForm to Save to Supabase
1. Open `src/pages/ContentForm.tsx` in your editor
2. Find the `handleSubmit` function (around line 50-60)
3. Look for this line: `storage.saveSKU(sku);`
4. We need to replace it with Supabase. I'll show you the exact change next.

## ✅ Step 9: Make the Actual Code Changes
**In `src/pages/ContentForm.tsx`:**

1. At the top, add this import (after the other imports):
   ```typescript
   import { supabaseData } from '../lib/supabaseData';
   ```

2. Find the `handleSubmit` function and change it from:
   ```typescript
   storage.saveSKU(sku);
   navigate(`/preview?id=${sku.id}`);
   ```
   
   To:
   ```typescript
   try {
     await supabaseData.saveSKU(sku);
     navigate(`/preview?id=${sku.id}`);
   } catch (error) {
     console.error('Error saving:', error);
     alert('Failed to save. Check console for details.');
   }
   ```

3. Make the function `async` - change:
   ```typescript
   const handleSubmit = (e: React.FormEvent) => {
   ```
   
   To:
   ```typescript
   const handleSubmit = async (e: React.FormEvent) => {
   ```

4. Save the file

## ✅ Step 10: Update Dashboard to Load from Supabase
1. Open `src/pages/Dashboard.tsx`
2. Add this import at the top:
   ```typescript
   import { supabaseData } from '../lib/supabaseData';
   import { useState, useEffect } from 'react';
   ```

3. Find where it says `const skus = user ? storage.getSKUs(user.id) : [];`
4. Replace the entire Dashboard component with this pattern:
   ```typescript
   const [skus, setSkus] = useState<SKU[]>([]);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
     async function loadSKUs() {
       if (user) {
         try {
           const data = await supabaseData.getSKUs(user.id);
           setSkus(data);
         } catch (error) {
           console.error('Error loading SKUs:', error);
         } finally {
           setLoading(false);
         }
       }
     }
     loadSKUs();
   }, [user]);
   ```

5. Add a loading state check before rendering:
   ```typescript
   if (loading) {
     return <div className="p-8">Loading...</div>;
   }
   ```

## ✅ Step 11: Test Saving a New SKU
1. Go to `http://localhost:5173` in your browser
2. Sign up or login (if needed)
3. Click "Create New Experience"
4. Select "Basic" template
5. Fill out the form:
   - Product Name: "Test Product"
   - Hero Image URL: `https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800`
   - Description: "This is a test"
   - CTA Link: `https://example.com`
6. Click "Save & Preview"
7. **Check Supabase:** Go to Supabase Dashboard → Table Editor → `experiences` table
8. You should see a new row with your data!

## ✅ Step 12: Update Preview Page
1. Open `src/pages/Preview.tsx`
2. Add imports:
   ```typescript
   import { supabaseData } from '../lib/supabaseData';
   import { useState, useEffect } from 'react';
   ```

3. Replace the `useEffect` that loads the SKU to use Supabase:
   ```typescript
   useEffect(() => {
     async function loadSKU() {
       if (!skuId) {
         navigate('/');
         return;
       }
       try {
         const found = await supabaseData.getSKUById(skuId);
         if (found) {
           setSku(found);
         } else {
           navigate('/');
         }
       } catch (error) {
         console.error('Error loading SKU:', error);
         navigate('/');
       }
     }
     loadSKU();
   }, [skuId, navigate]);
   ```

## ✅ Step 13: Update Publish Function
In `src/pages/Preview.tsx`, update `handlePublish`:
```typescript
const handlePublish = async () => {
  if (!sku) return;
  try {
    await supabaseData.updateStatus(sku.id, 'published');
    const updated: SKU = { ...sku, status: 'published', updatedAt: new Date().toISOString() };
    setSku(updated);
    navigate(`/published?slug=${sku.slug}`);
  } catch (error) {
    console.error('Error publishing:', error);
    alert('Failed to publish. Check console.');
  }
};
```

## ✅ Step 14: Update PublicSKU Page
1. Open `src/pages/PublicSKU.tsx`
2. Replace the `useEffect` to use Supabase:
   ```typescript
   useEffect(() => {
     async function loadSKU() {
       if (!slug) return;
       try {
         const found = await supabaseData.getSKUBySlug(slug);
         if (found) {
           setSku(found);
           // Increment page view (you can add this to Supabase later)
         }
       } catch (error) {
         console.error('Error loading SKU:', error);
       }
     }
     loadSKU();
   }, [slug]);
   ```

## ✅ Step 15: Final Test - Complete Flow
1. Clear your browser's localStorage (DevTools → Application → Local Storage → Clear)
2. Go to `http://localhost:5173`
3. Sign up with a new email
4. Create a new experience
5. Fill out the form and save
6. Check Supabase dashboard - you should see the record
7. Click "Publish"
8. Check Supabase - status should be "published"
9. Copy the public URL and open it in a new tab
10. It should load from Supabase!

---

## 🐛 Troubleshooting

**"Module not found" errors:**
- Make sure you ran `npm install @supabase/supabase-js`
- Restart your dev server

**"Failed to fetch" errors:**
- Check your `.env.local` file has the correct URL and key
- Restart the dev server after changing .env.local

**"relation does not exist" errors:**
- Run the SQL from Step 6 to create the `experiences` table

**Data not appearing:**
- Check browser console for errors
- Check Supabase dashboard → Table Editor to see if data is there
- Verify RLS (Row Level Security) policies in Supabase allow reads/writes

