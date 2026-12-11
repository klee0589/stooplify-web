import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Share2, Globe } from 'lucide-react';
import RelatedContent from '@/components/blog/RelatedContent';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import ReactMarkdown from 'react-markdown';
import BlogParagraph from '@/components/blog/BlogParagraph';
import remarkGfm from 'remark-gfm';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { format } from 'date-fns';

const ui = {
  en: {
    backToBlog: 'Back to Blog',
    minRead: 'min read',
    by: 'By',
    share: 'Share',
    readyToFindDeal: 'Ready to Find Your Next Great Deal?',
    discoverDeals: 'Discover amazing yard sales and secondhand treasures in your neighborhood',
    browseSales: 'Browse Yard Sales',
    noPost: 'No post specified',
    postNotFound: 'Post not found',
    backBtn: 'Back to Blog',
    noSpanish: 'Spanish version coming soon.',
  },
  es: {
    backToBlog: 'Volver al Blog',
    minRead: 'min de lectura',
    by: 'Por',
    share: 'Compartir',
    readyToFindDeal: '¿Listo para Encontrar tu Próxima Gran Oferta?',
    discoverDeals: 'Descubre increíbles ventas de garaje y tesoros de segunda mano en tu vecindario',
    browseSales: 'Ver Ventas',
    noPost: 'No se especificó publicación',
    postNotFound: 'Publicación no encontrada',
    backBtn: 'Volver al Blog',
    noSpanish: 'Versión en español próximamente.',
  }
};

export default function BlogSlug() {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract slug from the path: /blog/some-slug → "some-slug"
  const pathParts = location.pathname.split('/').filter(Boolean);
  const slug = pathParts[pathParts.length - 1] || null;

  const [language, setLanguage] = useState(() => localStorage.getItem('stooplify_lang') || 'en');
  const [postLang, setPostLang] = useState(() => localStorage.getItem('stooplify_lang') || 'en');


  useEffect(() => {
    const handleLangChange = (e) => {
      setLanguage(e.detail);
      setPostLang(e.detail);
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  const isSpanish = postLang === 'es';
  const t = ui[language] || ui.en;

  const { data: post, isLoading, error } = useQuery({
    queryKey: ['blogPost', slug],
    queryFn: async () => {
      const posts = await base44.entities.BlogPost.filter({ slug, status: 'published' });
      if (posts.length === 0) return null;
      return posts[0];
    },
    enabled: !!slug
  });

  const incrementViewMutation = useMutation({
    mutationFn: async () => {
      if (!post) return;
      await base44.entities.BlogPost.update(post.id, {
        view_count: (post.view_count || 0) + 1
      });
    }
  });

  useEffect(() => {
    if (post) incrementViewMutation.mutate();
  }, [post?.id]);

  // Archived or removed posts must return a real 404, not a 200 soft-404,
  // otherwise search engines keep thin/duplicate URLs indexed.
  useEffect(() => {
    if (isLoading || !slug || post) return;
    if (error) return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [isLoading, slug, post, error]);

  const handleShare = async () => {
    const shareUrl = `https://stooplify.com/blog/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: displayTitle, text: displayExcerpt, url: shareUrl });
      } catch (err) {}
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert(isSpanish ? '¡Enlace copiado!' : 'Link copied to clipboard!');
    }
  };

  if (!slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{t.noPost}</h1>
          <Button onClick={() => navigate(createPageUrl('Blog'))}>{t.backBtn}</Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#14B8FF] border-t-transparent" />
      </div>
    );
  }

  if (error) return <div role="alert" className="mx-auto max-w-xl px-6 py-24 text-center">We couldn’t load this article. <button type="button" className="underline" onClick={() => window.location.reload()}>Try again</button></div>;
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <SEO title="Article unavailable | Stooplify" noindex />
          <h1 className="text-2xl font-bold mb-4">{t.postNotFound}</h1>
          <Button onClick={() => navigate(createPageUrl('Blog'))}>{t.backBtn}</Button>
        </div>
      </div>
    );
  }

  const hasSpanish = !!(post.title_es && post.content_es);

  const displayTitle = isSpanish ? (post.title_es || post.title) : post.title;
  const displayExcerpt = isSpanish ? (post.excerpt_es || post.excerpt) : post.excerpt;
  const displayContent = isSpanish ? (post.content_es || post.content) : post.content;

  const handleToggleTranslation = () => setPostLang(isSpanish ? 'en' : 'es');
  const canonicalUrl = `https://stooplify.com/blog/${slug}`;

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://stooplify.com" },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://stooplify.com/blog" },
      { "@type": "ListItem", "position": 3, "name": displayTitle, "item": canonicalUrl },
    ]
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": displayTitle,
    "description": (isSpanish ? post.meta_description_es : post.meta_description) || post.excerpt,
    "image": post.featured_image_url,
    "datePublished": post.publish_date,
    "dateModified": post.updated_date || post.publish_date,
    "inLanguage": isSpanish ? "es" : "en",
    "author": {
      "@type": "Person",
      "name": post.author_name || "Stooplify Team"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Stooplify",
      "logo": { "@type": "ImageObject", "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6963ddb3a6f317a7cba3c5d6/ada49740a_Stooplify-01.png" }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "keywords": post.meta_keywords?.join(', ')
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <SEO
        title={`${displayTitle} | ${isSpanish ? 'Blog de Stooplify' : 'Stooplify Blog'}`}
        description={(isSpanish ? post.meta_description_es : post.meta_description) || post.excerpt}
        keywords={post.meta_keywords?.join(', ')}
        image={post.featured_image_url}
        url={canonicalUrl}
        type="article"
        structuredData={[breadcrumbData, structuredData]}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-28 pb-12">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Blog'))}
            className="gap-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backToBlog}
          </Button>
        </motion.div>

        {/* Header */}
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <Badge key={tag} className="bg-[#14B8FF]/10 text-[#14B8FF] hover:bg-[#14B8FF]/20 font-medium">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {displayTitle}
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {displayExcerpt}
          </p>

          <div className="flex items-center justify-between flex-wrap gap-4 py-4 border-y border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {format(new Date(post.publish_date), 'MMMM d, yyyy')}
              </span>
              {post.reading_time_minutes && (
                <>
                  <span className="text-gray-300 dark:text-gray-600">•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {post.reading_time_minutes} {t.minRead}
                  </span>
                </>
              )}
              <span className="text-gray-300 dark:text-gray-600">•</span>
              <span>{t.by} {post.author_name || 'Stooplify Team'}</span>
            </div>

            <div className="flex items-center gap-2">
              {hasSpanish && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleToggleTranslation}
                  className="gap-2 hover:bg-[#14B8FF] hover:text-white hover:border-[#14B8FF]"
                >
                  <Globe className="w-4 h-4" />
                  {isSpanish ? 'English' : 'Español'}
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="gap-2 hover:bg-[#14B8FF] hover:text-white hover:border-[#14B8FF]"
              >
                <Share2 className="w-4 h-4" />
                {t.share}
              </Button>
            </div>
          </div>
        </motion.header>

        {/* Featured Image */}
        {post.featured_image_url && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800"
          >
            <img src={post.featured_image_url} alt={post.title} className="w-full h-auto" />
          </motion.div>
        )}

        {/* Advertising paused pending certified consent setup. */}

        {/* In-content CTA — top */}
        <div className="my-8 p-5 bg-gradient-to-r from-[#14B8FF]/10 to-[#FF6F61]/10 border border-[#14B8FF]/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 not-prose">
          <div>
            <p className="font-semibold text-[#2E3A59] dark:text-white mb-0.5">Looking for stoop sales near you this weekend?</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Browse Brooklyn, Queens & Manhattan sales on the live map — free to use.</p>
          </div>
          <a href="/yard-sales" className="shrink-0 px-5 py-2.5 bg-[#FF6F61] text-white rounded-xl font-semibold text-sm hover:bg-[#e85d50] transition-colors whitespace-nowrap">
            Browse Stooplify →
          </a>
        </div>

        {/* No Spanish version notice */}
        {isSpanish && !hasSpanish && (
          <div className="mb-8 px-4 py-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg text-sm text-yellow-700 dark:text-yellow-400">
            {t.noSpanish}
          </div>
        )}

        {/* Content */}
        <div className="text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
          <ReactMarkdown
            key={postLang}
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h1 className="text-4xl font-bold text-gray-900 dark:text-white mt-20 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>{children}</h1>,
              h2: ({ children }) => <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-20 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>{children}</h2>,
              h3: ({ children }) => <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-16 mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>{children}</h3>,
              h4: ({ children }) => <h4 className="text-xl font-bold text-gray-900 dark:text-white mt-12 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>{children}</h4>,
              p: BlogParagraph,
              a: ({ href, children }) => <a href={href} className="text-[#14B8FF] font-medium hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
              strong: ({ children }) => <strong className="font-semibold text-gray-900 dark:text-white">{children}</strong>,
              ul: ({ children }) => <ul className="list-disc pl-8 my-10 space-y-3" style={{ fontFamily: 'Inter, sans-serif' }}>{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-8 my-10 space-y-3" style={{ fontFamily: 'Inter, sans-serif' }}>{children}</ol>,
              li: ({ children }) => <li className="text-lg leading-relaxed text-gray-700 dark:text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>{children}</li>,
              blockquote: ({ children }) => <blockquote className="border-l-4 border-[#14B8FF] bg-gray-50 dark:bg-gray-800 py-6 px-8 my-12 rounded-r-lg" style={{ fontFamily: 'Inter, sans-serif' }}>{children}</blockquote>,
              code: ({ inline, children }) => (
                inline
                  ? <code className="text-[#14B8FF] bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded font-mono text-sm">{children}</code>
                  : <code className="block text-[#14B8FF] bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm my-8 overflow-x-auto">{children}</code>
              ),
              img: ({ src, alt }) => <img src={src} alt={alt} className="w-full h-auto rounded-lg my-12" />,
              hr: () => <hr className="my-16 border-gray-200 dark:border-gray-700" />,
              table: ({ children }) => (
                <TableContainer component={Paper} elevation={2} sx={{ my: 4, borderRadius: 2 }}>
                  <Table sx={{ minWidth: 300 }} size="medium">{children}</Table>
                </TableContainer>
              ),
              thead: ({ children }) => <TableHead sx={{ backgroundColor: '#f0f9ff' }}>{children}</TableHead>,
              tbody: ({ children }) => <TableBody>{children}</TableBody>,
              tr: ({ children }) => <TableRow sx={{ '&:last-child td': { border: 0 }, '&:hover': { backgroundColor: '#f8fafc' } }}>{children}</TableRow>,
              th: ({ children }) => <TableCell sx={{ fontWeight: 700, color: '#1a2842', fontFamily: 'Poppins, sans-serif', fontSize: '0.95rem', borderBottom: '2px solid #14B8FF' }}>{children}</TableCell>,
              td: ({ children }) => <TableCell sx={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: '#374151' }}>{children}</TableCell>,
            }}
          >
            {displayContent}
          </ReactMarkdown>
        </div>


        {/* In-content CTA — bottom */}
        <div className="my-10 p-6 bg-[#2E3A59] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-white mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>Ready to find a stoop sale near you?</p>
            <p className="text-sm text-white/80">Check the dates and locations on the map, or add your own sale.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <a href="/yard-sales" className="px-5 py-2.5 bg-[#FF6F61] text-white rounded-xl font-semibold text-sm hover:bg-[#e85d50] transition-colors text-center whitespace-nowrap">Browse Sales →</a>
            <a href="/add-yard-sale" className="px-5 py-2.5 bg-white/10 text-white border border-white/20 rounded-xl font-semibold text-sm hover:bg-white/20 transition-colors text-center whitespace-nowrap">List Yours Free</a>
          </div>
        </div>

        {/* Related Content: articles, cities, guides */}
        <RelatedContent currentSlug={slug} />

        {/* Internal linking: guides section */}
        <div className="mt-16 p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl">
          <h3 className="text-xl font-bold text-[#2E3A59] dark:text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            📚 Related Guides
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'How to Price Items for a Yard Sale', href: '/guides-pricing-yard-sale-items' },
              { label: 'Best Days & Times to Host a Sale', href: '/guides-best-time-yard-sale' },
              { label: 'How to Advertise Your Yard Sale', href: '/guides-advertise-yard-sale' },
              { label: 'Where to Find Yard Sales Near You', href: '/guides-find-yard-sales' },
              { label: 'Do You Need a Permit in NYC?', href: '/guides-permit-requirements-nyc' },
              { label: 'Guide for Seniors: List a Sale Online', href: '/guides-seniors-yard-sales' },
            ].map((g) => (
              <a key={g.href} href={g.href} className="flex items-center gap-2 text-[#14B8FF] hover:underline text-sm font-medium">
                <span>→</span> {g.label}
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/yard-sales" className="px-4 py-2 bg-[#14B8FF] text-white rounded-lg text-sm font-semibold hover:bg-[#0da3e6]">Browse Yard Sales</a>
            <a href="/add-yard-sale" className="px-4 py-2 bg-[#FF6F61] text-white rounded-lg text-sm font-semibold hover:bg-[#e85d50]">List Your Sale Free</a>
            <a href="/guides" className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-semibold hover:border-[#14B8FF] hover:text-[#14B8FF]">All Guides</a>
          </div>
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 p-8 bg-gradient-to-r from-[#14B8FF] to-[#0da3e6] rounded-2xl text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {t.readyToFindDeal}
          </h3>
          <p className="mb-6 text-white/90">
            {t.discoverDeals}
          </p>
          <Button
            onClick={() => navigate(createPageUrl('YardSales'))}
            className="bg-white text-[#14B8FF] hover:bg-gray-100"
          >
            {t.browseSales}
          </Button>
        </motion.div>
      </article>
    </div>
  );
}