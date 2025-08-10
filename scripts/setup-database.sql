-- Free Supabase database setup
-- Run this in your Supabase SQL editor

-- Create content table
CREATE TABLE IF NOT EXISTS content_generated (
    id SERIAL PRIMARY KEY,
    topic VARCHAR(255) NOT NULL,
    script TEXT NOT NULL,
    caption TEXT NOT NULL,
    hashtags TEXT[] NOT NULL,
    video_idea TEXT NOT NULL,
    best_time VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    posted_at TIMESTAMP,
    engagement_rate DECIMAL(5,2),
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0
);

-- Create automation logs table
CREATE TABLE IF NOT EXISTS automation_logs (
    id SERIAL PRIMARY KEY,
    workflow_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create user preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    posting_schedule JSONB,
    content_themes TEXT[],
    automation_enabled BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample data
INSERT INTO content_generated (topic, script, caption, hashtags, video_idea, best_time) VALUES
('productivity tips', 'Hook: This productivity hack will save you 2 hours daily!', 'The productivity secret that changed my life 🚀', ARRAY['#productivity', '#tips', '#viral'], 'Split screen showing chaotic vs organized workspace', '6:00 PM - 8:00 PM'),
('cooking hacks', 'Hook: This cooking trick will blow your mind!', 'The cooking hack every chef knows 👨‍🍳', ARRAY['#cooking', '#hacks', '#viral'], 'Before and after of cooking technique', '12:00 PM - 1:00 PM');

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_content_created_at ON content_generated(created_at);
CREATE INDEX IF NOT EXISTS idx_content_topic ON content_generated(topic);
CREATE INDEX IF NOT EXISTS idx_automation_logs_created_at ON automation_logs(created_at);
