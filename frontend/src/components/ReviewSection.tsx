'use client';

import React, { useState, useEffect } from 'react';
import { Review, Listing } from '@/types';
import { useUser } from '@/context/UserContext';
import { fetchListingReviews, createReview } from '@/lib/api';
import { Star, MessageSquarePlus, X, Sparkles } from 'lucide-react';

interface ReviewSectionProps {
  listing: Listing;
}

export default function ReviewSection({ listing }: ReviewSectionProps) {
  const { currentUser, showToast } = useUser();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Form states
  const [rating, setRating] = useState(5.0);
  const [cleanliness, setCleanliness] = useState(5.0);
  const [accuracy, setAccuracy] = useState(5.0);
  const [communication, setCommunication] = useState(5.0);
  const [location, setLocation] = useState(5.0);
  const [checkInRating, setCheckInRating] = useState(5.0);
  const [value, setValue] = useState(5.0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadReviews = async () => {
    try {
      const data = await fetchListingReviews(listing.id);
      setReviews(data);
    } catch (e) {
      console.error("Failed to load reviews", e);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [listing.id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    try {
      await createReview({
        listing_id: listing.id,
        user_id: currentUser.id,
        rating,
        cleanliness,
        accuracy,
        communication,
        location,
        check_in_rating: checkInRating,
        value,
        comment,
      });

      showToast("Thank you! Review published successfully! ⭐");
      setComment('');
      setIsWriteModalOpen(false);
      loadReviews();
    } catch (err: any) {
      alert("Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  };

  const RATING_CATEGORIES = [
    { label: 'Cleanliness', score: 4.9 },
    { label: 'Accuracy', score: 4.9 },
    { label: 'Communication', score: 5.0 },
    { label: 'Location', score: 4.9 },
    { label: 'Check-in', score: 5.0 },
    { label: 'Value', score: 4.8 },
  ];

  return (
    <div className="pt-8 border-t border-gray-200 space-y-8">
      {/* Overall Score Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Star className="w-7 h-7 fill-airbnb-black text-airbnb-black" />
          <h2 className="text-2xl font-bold text-airbnb-black">
            {listing.rating.toFixed(2)} • {reviews.length || listing.review_count} reviews
          </h2>
        </div>

        <button
          onClick={() => setIsWriteModalOpen(true)}
          className="flex items-center gap-2 border border-airbnb-black bg-white text-airbnb-black hover:bg-gray-50 font-bold text-sm py-2.5 px-5 rounded-2xl transition shadow-sm self-start md:self-auto"
        >
          <MessageSquarePlus className="w-4 h-4 text-airbnb-red" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Subcategory Progress Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 py-4">
        {RATING_CATEGORIES.map((cat) => (
          <div key={cat.label} className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-airbnb-black">{cat.label}</span>
            <div className="flex items-center gap-3 w-48">
              <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-airbnb-black rounded-full"
                  style={{ width: `${(cat.score / 5) * 100}%` }}
                />
              </div>
              <span className="text-xs font-bold text-airbnb-black w-6 text-right">{cat.score}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Reviews Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="space-y-3 p-4 border border-gray-100 rounded-2xl bg-gray-50/50">
            <div className="flex items-center gap-3">
              {rev.user?.avatar_url ? (
                <img
                  src={rev.user.avatar_url}
                  alt={rev.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-rose-500 text-white font-bold flex items-center justify-center">
                  {rev.user?.name ? rev.user.name.charAt(0) : 'U'}
                </div>
              )}
              <div>
                <p className="text-sm font-bold text-airbnb-black">{rev.user?.name || 'Guest'}</p>
                <p className="text-xs text-gray-400">
                  {new Date(rev.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.round(rev.rating) }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-airbnb-black text-airbnb-black" />
              ))}
            </div>

            <p className="text-sm text-gray-700 font-light leading-relaxed">{rev.comment}</p>
          </div>
        ))}
      </div>

      {/* Write Review Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-modal overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-airbnb-black">Write a Review</h3>
              <button onClick={() => setIsWriteModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Overall Rating (1 - 5)</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-500 hover:scale-110 transition"
                    >
                      <Star className={`w-7 h-7 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    </button>
                  ))}
                  <span className="text-base font-bold ml-2 text-airbnb-black">{rating}.0</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Your Experience Review</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share details about your stay, cleanliness, location, and host hospitality..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full border border-gray-300 rounded-2xl p-4 text-sm font-medium focus:ring-2 focus:ring-airbnb-black focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className="w-full bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold py-3.5 rounded-2xl transition shadow-md disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Publish Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
