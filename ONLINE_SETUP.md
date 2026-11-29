# Cloud Database & Storage Setup Instructions

To get your database and backend fully online (live cloud database + storage bucket), follow these 3 steps:

### Step 1: Create a Free Supabase Project
1. Go to [Supabase](https://supabase.com) and create a new free project.
2. Once your project is ready, navigate to **Project Settings > API** to copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon / public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **service_role key** (`SUPABASE_SERVICE_ROLE_KEY`)

3. Update your `.env.local` (and cloud environment variables) with these keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

### Step 2: Initialize Database Tables & RLS Policies
1. In your Supabase dashboard, go to the **SQL Editor**.
2. Open the file `supabase-schema.sql` in this repository, copy its entire contents, paste it into the Supabase SQL Editor, and click **Run**.
   *This will create the `profiles`, `otp_verifications`, `study_materials`, and `material_reports` tables with secure Row Level Security (RLS) policies.*

### Step 3: Create Storage Bucket for PDFs & Documents
1. In your Supabase dashboard, go to **Storage**.
2. Click **Create a new bucket**:
   - Bucket name: `study-materials`
   - Public bucket: **Enabled** (checked)
3. Click **Save**.

---

### Deploying Online (Vercel / Google Cloud)
- **Vercel (Recommended for Next.js)**: Push your repository to GitHub, import the project into [Vercel](https://vercel.com), add the three Supabase environment variables under Project Settings > Environment Variables, and click Deploy.
- **Google Cloud / Docker**: Build and deploy the container image using the provided `Dockerfile` and `app.yaml` with your live environment variables injected.
