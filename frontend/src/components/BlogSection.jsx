import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/mockData';
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal';

const BlogSection = () => {
  const headerRef = useScrollReveal();
  const gridRef = useStaggerReveal();

  // Magazine layout: first post is large, rest are small
  const mainPost = blogPosts[0];
  const sidePosts = blogPosts.slice(1);

  return (
    <section id="blog" className="py-24 sm:py-32 bg-luxury-white">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="lux-reveal mb-16 sm:mb-20">
          <span className="text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury-wide uppercase">
            Our Journal
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mt-3 gap-4">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-luxury-charcoal leading-[1.1]">
              Insights & News
            </h2>
            <a
              href="#blog"
              className="inline-flex items-center text-luxury-gold text-[11px] font-sans font-semibold tracking-luxury uppercase hover:text-luxury-gold-dark transition-colors duration-400 group"
            >
              All Articles
              <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
          <div className="w-16 h-[1px] bg-luxury-gold mt-8" />
        </div>

        {/* Magazine Grid: 1 large + small stack */}
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lux-stagger">
          {/* Main Featured Post */}
          {mainPost && (
            <article className="lux-reveal group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
                <img
                  src={mainPost.image}
                  alt={mainPost.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-luxury-charcoal/80 backdrop-blur-sm text-white text-[10px] font-sans font-semibold tracking-luxury uppercase rounded-full">
                    {mainPost.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-luxury-charcoal/40 font-sans text-[11px] tracking-wide uppercase mb-3">
                <span>{mainPost.date}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {mainPost.readTime}
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-luxury-charcoal leading-tight mb-3 group-hover:text-luxury-gold transition-colors duration-400">
                {mainPost.title}
              </h3>
              <p className="font-sans text-luxury-charcoal/50 text-sm leading-relaxed">
                {mainPost.excerpt}
              </p>
            </article>
          )}

          {/* Side Posts Stack */}
          <div className="space-y-8">
            {sidePosts.map((post) => (
              <article key={post.id} className="lux-reveal group cursor-pointer flex gap-6">
                <div className="relative w-32 sm:w-40 flex-shrink-0 aspect-square overflow-hidden rounded-sm">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-luxury-charcoal/40 font-sans text-[10px] tracking-wide uppercase mb-2">
                    <span>{post.category}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-light text-luxury-charcoal leading-tight group-hover:text-luxury-gold transition-colors duration-400">
                    {post.title}
                  </h3>
                  <p className="font-sans text-luxury-charcoal/40 text-xs mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
