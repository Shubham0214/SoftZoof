-- ============================================================================
-- SoftZoof — Row Level Security (RLS) & Storage Policies
-- Public visitors may read ONLY published/active content.
-- Only authenticated admins (profiles.role = 'admin') may write content.
-- Inquiries: public visitors cannot read; server-side service role inserts.
-- ============================================================================

-- Enable RLS on all 13 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- profiles
-- ----------------------------------------------------------------------------
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Admins can manage profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- categories
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- technologies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read technologies"
  ON public.technologies FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage technologies"
  ON public.technologies FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- projects
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published projects"
  ON public.projects FOR SELECT
  USING (is_published = true AND status <> 'Archived');

CREATE POLICY "Admins can manage all projects"
  ON public.projects FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- project_media
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read media for published projects"
  ON public.project_media FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_id AND p.is_published = true AND p.status <> 'Archived'
    )
  );

CREATE POLICY "Admins can manage project_media"
  ON public.project_media FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- project_technologies
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read technologies for published projects"
  ON public.project_technologies FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_id AND p.is_published = true AND p.status <> 'Archived'
    )
  );

CREATE POLICY "Admins can manage project_technologies"
  ON public.project_technologies FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- services
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published services"
  ON public.services FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can manage services"
  ON public.services FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- team_members
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read active team members"
  ON public.team_members FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage team members"
  ON public.team_members FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- testimonials
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published testimonials"
  ON public.testimonials FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- articles
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read published articles"
  ON public.articles FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can manage articles"
  ON public.articles FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- inquiries (strictly private; server-side service role inserts, admin manages)
-- ----------------------------------------------------------------------------
CREATE POLICY "Admins can manage inquiries"
  ON public.inquiries FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- site_settings
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage site settings"
  ON public.site_settings FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- social_links
-- ----------------------------------------------------------------------------
CREATE POLICY "Public can read active social links"
  ON public.social_links FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage social links"
  ON public.social_links FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- Supabase Storage: portfolio-media bucket
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view portfolio media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Admins can upload portfolio media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins can update portfolio media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins can delete portfolio media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());
