import { fetchPost, WordPressPost, stripHtml, formatDate } from '@/lib/wordpress';
import Header from '@/components/Header';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post: WordPressPost | null = await fetchPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back to Blog */}
        <Link
          href="/blog"
          className="inline-flex items-center text-green-600 hover:text-green-700 font-medium mb-8"
        >
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Blog
        </Link>

        {/* Featured Image */}
        {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
          <div className="mb-8">
            <img
              src={post._embedded['wp:featuredmedia'][0].source_url}
              alt={post._embedded['wp:featuredmedia'][0].alt_text || post.title.rendered}
              className="w-full h-64 md:h-96 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Post Meta */}
        <div className="mb-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span>{formatDate(post.date)}</span>
            {post._embedded?.['wp:term']?.[0] && (
              <span className="ml-4 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                {post._embedded['wp:term'][0][0]?.name}
              </span>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {stripHtml(post.title.rendered)}
          </h1>
        </div>

        {/* Post Content */}
        <div 
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-green-600 prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        {/* Tags */}
        {post._embedded?.['wp:term']?.[1] && post._embedded['wp:term'][1].length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post._embedded['wp:term'][1].map((tag) => (
                <span
                  key={tag.id}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 bg-green-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to work with us?
          </h3>
          <p className="text-gray-600 mb-6">
            Let's discuss how we can help bring your project to life.
          </p>
          <button className="bg-teal hover:bg-teal-dark text-white px-8 py-3 rounded-md font-medium transition-colors cursor-pointer">
            Book A Discovery Call
          </button>
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  // This would be used for static generation in a real app
  // For now, we'll rely on dynamic rendering
  return [];
}
