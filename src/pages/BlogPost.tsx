import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase, BlogPost as BlogPostType } from '../lib/supabase';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      if (!slug) return;

      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      setPost(data);
      setLoading(false);
    }
    fetchPost();
  }, [slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('da-DK', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 px-4">
        <h1 className="text-3xl font-bold text-white mb-4">Indlæg ikke fundet</h1>
        <p className="text-gray-400 mb-8">Det blogindlæg du leder efter eksisterer ikke.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-cyan-400 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Tilbage til blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Tilbage til blog
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.created_at)}</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            {post.title}
          </h1>

          <p className="text-xl text-gray-400">
            {post.excerpt}
          </p>
        </div>

        {post.image_url && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        )}

        <div className="prose prose-lg prose-invert max-w-none">
          <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="card-gradient rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Klar til at booste din online synlighed?
            </h3>
            <p className="text-gray-400 mb-6">
              Book et gratis strategiopkald og lad os hjælpe dig med at nå top 3 på Google.
            </p>
            <a href="/#contact" className="btn-primary inline-flex items-center gap-2">
              Book et gratis opkald
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
