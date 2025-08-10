-- Supabase Database Setup
-- Run this in your Supabase SQL Editor

-- Enable Row Level Security
ALTER TABLE IF EXISTS content_generated ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS automation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS user_preferences ENABLE ROW LEVEL SECURITY;

-- Create content_generated table
CREATE TABLE IF NOT EXISTS content_generated (
    id BIGSERIAL PRIMARY KEY,
    topic VARCHAR(255) NOT NULL,
    script TEXT NOT NULL,
    caption TEXT NOT NULL,
    hashtags TEXT[] NOT NULL DEFAULT '{}',
    video_idea TEXT NOT NULL,
    best_time VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    posted_at TIMESTAMP WITH TIME ZONE,
    engagement_rate DECIMAL(5,2),
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    user_id UUID REFERENCES auth.users(id) DEFAULT auth.uid()
);

-- Create automation_logs table
CREATE TABLE IF NOT EXISTS automation_logs (
    id BIGSERIAL PRIMARY KEY,
    workflow_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user_id UUID REFERENCES auth.users(id) DEFAULT auth.uid()
);

-- Create user_preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) DEFAULT auth.uid(),
    posting_schedule JSONB DEFAULT '{}',
    content_themes TEXT[] DEFAULT '{}',
    automation_enabled BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_content_created_at ON content_generated(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_content_topic ON content_generated(topic);
CREATE INDEX IF NOT EXISTS idx_content_user_id ON content_generated(user_id);
CREATE INDEX IF NOT EXISTS idx_automation_logs_created_at ON automation_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_automation_logs_user_id ON automation_logs(user_id);

-- Row Level Security Policies
-- Allow users to see only their own content
CREATE POLICY "Users can view own content" ON content_generated
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own content" ON content_generated
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own content" ON content_generated
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own content" ON content_generated
    FOR DELETE USING (auth.uid() = user_id);

-- Similar policies for other tables
CREATE POLICY "Users can view own logs" ON automation_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own logs" ON automation_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own preferences" ON user_preferences
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own preferences" ON user_preferences
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own preferences" ON user_preferences
    FOR UPDATE USING (auth.uid() = user_id);

-- Insert sample data (optional)
INSERT INTO content_generated (topic, script, caption, hashtags, video_idea, best_time) VALUES
('productivity tips', 
 'Hook: "This productivity hack will save you 2 hours daily!"

Main Content:
- The surprising truth about productivity
- Why most people get this wrong
- The simple solution that actually works
- Real results you can expect

CTA: "Save this post and follow for more productivity tips! 💡"',
 'The productivity secret that changed my life 🚀

Here''s what I learned after trying everything:

✅ This works
✅ This is game-changing  
✅ This gets results

❌ Don''t make these common mistakes

Save this post if you found it helpful!

#productivity #contentcreator #viral #tips #hack #trending #fyp #reels #instagram #growth',
 ARRAY['#productivity', '#viral', '#trending', '#tips', '#reels'],
 'Split-screen showing chaotic vs organized workspace',
 '6:00 PM - 8:00 PM (Peak engagement)'),

('cooking hacks', 
 'Hook: "This cooking trick will blow your mind!"

Main Content:
- The surprising truth about cooking hacks
- Why most people get this wrong
- The simple solution that actually works
- Real results you can expect

CTA: "Save this post and follow for more cooking tips! 💡"',
 'The cooking hack that changed everything 👨‍🍳

Here''s what I learned after trying everything:

✅ This works
✅ This is game-changing  
✅ This gets results

❌ Don''t make these common mistakes

Save this post if you found it helpful!

#cookinghacks #contentcreator #viral #tips #hack #trending #fyp #reels #instagram #growth',
 ARRAY['#cookinghacks', '#viral', '#trending', '#tips', '#reels'],
 'Before and after of cooking technique',
 '12:00 PM - 1:00 PM (Lunch break)');

-- Create a function to get user stats
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_posts', COUNT(*),
        'this_week', COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days'),
        'this_month', COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '30 days'),
        'avg_engagement', COALESCE(AVG(engagement_rate), 0),
        'total_likes', COALESCE(SUM(likes), 0),
        'total_comments', COALESCE(SUM(comments), 0),
        'time_saved_hours', COUNT(*) * 0.5
    ) INTO result
    FROM content_generated 
    WHERE user_id = user_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
