'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchPosts, fetchCategories, WordPressPost, WordPressCategory, stripHtml, formatDate } from '@/lib/wordpress';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BlogPage() {
  const [posts, setPosts] = useState<WordPressPost[]>([]);
  const [categories, setCategories] = useState<WordPressCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadPosts();
    loadCategories();
  }, [currentPage, searchTerm, selectedCategory]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const data = await fetchPosts(currentPage, 6, searchTerm, selectedCategory);
      setPosts(data);
      // For simplicity, we'll assume 10 pages max. In a real app, you'd get this from the API response headers
      setTotalPages(10);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadPosts();
  };

  const handleCategoryFilter = (categoryId: number | undefined) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Gorem ipsum dolor sit amet
          </h1>
          <div className="flex flex-col items-center">
            <div className="w-16 h-1 bg-teal mb-2"></div>
            <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-teal">
              Blog
            </span>
          </div>
        </div>

        {/* Search and Sort */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex-shrink-0">
              <select className="appearance-none bg-gray-100 border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Sort By</option>
                <option>Date</option>
                <option>Title</option>
                <option>Category</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Press Releases Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Featured Press Releases
          </h2>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-100 animate-pulse rounded-lg h-80"></div>
              ))}
            </div>
          ) : posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {posts.slice(0, 4).map((post) => (
                <article key={post.id} className="bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                  {/* Image with Overlay */}
                  <div className="relative h-48">
                    {post._embedded?.['wp:featuredmedia']?.[0]?.source_url ? (
                      <img
                        src={post._embedded['wp:featuredmedia'][0].source_url}
                        alt={post._embedded['wp:featuredmedia'][0].alt_text || post.title.rendered}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src="/city.png"
                        alt="City skyline"
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {/* Green Growth Overlay */}
                    <div className="absolute top-4 right-4">
                      <div className="w-12 h-12 bg-green-400 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                      {stripHtml(post.title.rendered) || "Corem ipsum dolor"}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {stripHtml(post.excerpt.rendered) || "Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center text-gray-900 hover:text-teal font-medium group transition-colors"
                    >
                      Read Case Study
                      <svg className="ml-2 h-4 w-4 text-teal group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts found.</p>
            </div>
          )}
        </div>

      </main>
      
      <Footer />
    </div>
  );
}
