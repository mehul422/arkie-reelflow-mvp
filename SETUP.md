# Setup Guide for Arkie AI Content Studio

## Quick Start (Demo Mode)

The application will run in demo mode by default without any configuration needed. Just run:

```bash
npm install --legacy-peer-deps
npm run dev
```

The app will be available at `http://localhost:3000`

## Full Setup with Database

To enable full functionality with data persistence, you'll need to set up Supabase:

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Wait for the project to be set up (takes ~2 minutes)

### 2. Get Your Credentials

1. In your Supabase dashboard, go to Settings > API
2. Copy your project URL and anon key

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Optional: Hugging Face API Key for enhanced AI features
HUGGINGFACE_API_KEY=your-huggingface-api-key-here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set Up the Database

1. In your Supabase dashboard, go to the SQL Editor
2. Run the SQL script from `scripts/supabase-setup.sql` to create the necessary tables

### 5. Restart the Application

```bash
npm run dev
```

## Optional Enhancements

### Hugging Face Integration

For enhanced AI content generation:

1. Sign up at [huggingface.co](https://huggingface.co)
2. Go to Settings > Access Tokens
3. Create a new token
4. Add it to your `.env.local` file as `HUGGINGFACE_API_KEY`

## Troubleshooting

### Missing Environment Variables
- The app will run in demo mode if environment variables are missing
- Check the console for any configuration warnings
- Ensure your `.env.local` file is in the root directory

### Database Connection Issues
- Verify your Supabase URL and anon key are correct
- Check that your Supabase project is active
- Make sure you've run the database setup script

### Dependencies Issues
- Use `npm install --legacy-peer-deps` to resolve React version conflicts
- Clear node_modules and package-lock.json if needed: `rm -rf node_modules package-lock.json && npm install --legacy-peer-deps`

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on git push

### Other Platforms

The app is a standard Next.js application and can be deployed to any platform that supports Node.js.

## Support

If you encounter any issues:

1. Check this setup guide
2. Verify all environment variables are set correctly
3. Check the console for error messages
4. Ensure all dependencies are installed with `--legacy-peer-deps` flag

The application is designed to work in demo mode even without full configuration, so you can explore the interface and features immediately. 