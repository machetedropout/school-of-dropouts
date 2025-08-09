// ResourceCard component for displaying educational content

import Link from 'next/link';
import { Resource } from '@/types';
import { Card } from '@/components/ui';
import { Clock, BookOpen, ArrowRight, Share2 } from 'lucide-react';
import { formatDate } from '@/utils/formatting';

interface ResourceCardProps {
  resource: Resource;
  showExcerpt?: boolean;
  showReadTime?: boolean;
  showShareButton?: boolean;
  className?: string;
}

export default function ResourceCard({ 
  resource, 
  showExcerpt = true,
  showReadTime = true,
  showShareButton = false,
  className = '' 
}: ResourceCardProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource.title,
          text: resource.excerpt,
          url: `/resources/${resource.slug}`
        });
      } catch (error) {
        // Fallback to copying URL
        navigator.clipboard.writeText(`${window.location.origin}/resources/${resource.slug}`);
      }
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(`${window.location.origin}/resources/${resource.slug}`);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className={`h-full flex flex-col ${className}`} hover>
      <div className="flex-1">
        {/* Resource Header */}
        <div className="mb-3">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-sod-black line-clamp-2 flex-1">
              {resource.title}
            </h3>
            {showShareButton && (
              <button
                onClick={handleShare}
                className="ml-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                title="Share this resource"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
            <span>{formatDate(resource.publishedAt)}</span>
            {showReadTime && (
              <>
                <span>•</span>
                <div className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{resource.readTime} min read</span>
                </div>
              </>
            )}
          </div>

          {/* Category and Difficulty */}
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-sod-yellow text-sod-black">
              {resource.category}
            </span>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(resource.difficulty)}`}>
              {resource.difficulty}
            </span>
          </div>
        </div>

        {/* Excerpt */}
        {showExcerpt && (
          <p className="text-gray-600 text-sm line-clamp-3 mb-4">
            {resource.excerpt}
          </p>
        )}

        {/* Tags */}
        {resource.tags.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {resource.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                >
                  #{tag}
                </span>
              ))}
              {resource.tags.length > 3 && (
                <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                  +{resource.tags.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Related Services */}
        {resource.relatedServices.length > 0 && (
          <div className="mb-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center text-sm text-blue-700 mb-1">
              <BookOpen className="w-4 h-4 mr-2" />
              <span className="font-medium">Related Services Available</span>
            </div>
            <p className="text-xs text-blue-600">
              Need help implementing this? We offer {resource.relatedServices.length} related service{resource.relatedServices.length !== 1 ? 's' : ''}.
            </p>
          </div>
        )}
      </div>

      {/* Read More Link */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <Link 
          href={`/resources/${resource.slug}`}
          className="flex items-center justify-between text-sod-red hover:text-red-700 transition-colors group"
        >
          <span className="font-medium">Read Full Guide</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </Card>
  );
}