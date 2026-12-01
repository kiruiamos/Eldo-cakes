import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { CakeVisual } from '../components/CakeVisual';
import { api, formatKes } from '../lib/api';
import type { CakeDetail, CakeSize } from '../types';

interface CakeDetailPageProps {
  cakeId: number;
  onBack: () => void;
  onAddToCart: (cake: CakeDetail, size: CakeSize, quantity: number) => void;
}

export function CakeDetailPage({ cakeId, onBack, onAddToCart }: CakeDetailPageProps) {
  const [cake, setCake] = useState<CakeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSizeId, setSelectedSizeId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Review form state
  const [reviewerName, setReviewerName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    api
      .getCake(cakeId)
      .then((data) => {
        if (!active) return;
        setCake(data);
        setSelectedSizeId(data.sizes[0]?.id ?? null);
        setQuantity(1);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load cake details.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [cakeId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white lg:col-span-7" />
          <div className="h-96 animate-pulse rounded-3xl bg-white lg:col-span-5" />
        </div>
      </div>
    );
  }

  if (error || !cake) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-3xl text-[#3E2723]">Cake Not Found</h1>
        <p className="mt-2 text-sm text-[#6D4C41]">{error ?? 'This cake may have been removed.'}</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E91E63] px-6 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Cakes</span>
        </button>
      </div>
    );
  }

  const activeSize =
    cake.sizes.find((s) => s.id === selectedSizeId) ?? cake.sizes[0] ?? null;

  const handleAdd = () => {
    if (!activeSize) return;
    onAddToCart(cake, activeSize, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleReviewSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setReviewError(null);
    setReviewSuccess(false);

    if (reviewerName.trim().length < 2) {
      setReviewError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 5) {
      setReviewError('Please write a review of at least 5 characters.');
      return;
    }

    setReviewSubmitting(true);
    try {
      const created = await api.createReview({
        cake_id: cake.id,
        reviewer_name: reviewerName.trim(),
        rating,
        comment: comment.trim(),
      });
      setCake((prev) =>
        prev
          ? {
              ...prev,
              reviews: [created, ...prev.reviews],
              review_count: prev.review_count + 1,
            }
          : prev,
      );
      setReviewerName('');
      setRating(5);
      setComment('');
      setReviewSuccess(true);
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Unable to submit review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6D4C41] transition-colors hover:text-[#E91E63]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Cakes Gallery</span>
        </button>
      </div>

      {/* Contiguous Product Detail Module */}
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Sticky Gallery Left */}
        <div className="lg:sticky lg:top-24 lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-[#3E2723]/10 bg-white shadow-md">
            <CakeVisual
              imageUrl={cake.image_url}
              name={cake.name}
              flavor={cake.flavor}
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Purchase Module Right */}
        <div className="space-y-6 rounded-3xl border border-[#3E2723]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6D4C41]">
              <span>{cake.category_name}</span>
              <span aria-hidden="true">·</span>
              <span>{cake.tier_name} Tier</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#3E2723]">
                <Star className="h-3.5 w-3.5 fill-[#FFD54F] text-[#FFD54F]" aria-hidden="true" />
                {cake.avg_rating.toFixed(1)} ({cake.review_count})
              </span>
            </div>

            <h1 className="font-display text-3xl text-[#3E2723]">{cake.name}</h1>

            <p className="text-sm font-medium text-[#E91E63]">
              Flavor: {cake.flavor}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#6D4C41]">{cake.description}</p>

          {/* Size Selection */}
          <div className="space-y-2.5 border-t border-[#3E2723]/10 pt-5">
            <span className="block text-xs font-semibold text-[#3E2723] uppercase">
              Choose Weight / Size
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {cake.sizes.map((size) => {
                const selected = activeSize?.id === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-all duration-150 ${
                      selected
                        ? 'border-[#E91E63] bg-[#FFF0F5] shadow-xs'
                        : 'border-[#3E2723]/15 bg-[#FFF8F0]/40 hover:border-[#E91E63]/50'
                    }`}
                  >
                    <span className="block text-xs font-semibold text-[#3E2723]">
                      {size.size_label}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#E91E63] tabular-nums">
                      {formatKes(size.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Subtotal */}
          {activeSize && (
            <div className="space-y-4 border-t border-[#3E2723]/10 pt-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs text-[#6D4C41]">Total Price</span>
                  <span className="text-2xl font-bold text-[#3E2723] tabular-nums">
                    {formatKes(activeSize.price * quantity)}
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#3E2723] hover:bg-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#3E2723] hover:bg-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-order-glow flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Order Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Order Bag</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reviews & Write a Review */}
      <section className="grid gap-10 border-t border-[#3E2723]/10 pt-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h2 className="font-display text-2xl text-[#3E2723]">Customer Reviews</h2>
            <p className="mt-1 text-sm text-[#6D4C41]">
              {cake.reviews.length === 0
                ? 'Be the first to share how this cake made your celebration special.'
                : `Showing ${cake.reviews.length} verified review${cake.reviews.length === 1 ? '' : 's'}.`}
            </p>
          </div>

          <div className="space-y-4">
            {cake.reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-[#3E2723]/10 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#3E2723]">
                    {review.reviewer_name}
                  </p>
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-3.5 w-3.5 ${
                          n <= review.rating
                            ? 'fill-[#FFD54F] text-[#FFD54F]'
                            : 'text-[#3E2723]/20'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#6D4C41]">
                  {review.comment}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#3E2723]/10 bg-white p-6 shadow-xs lg:col-span-5">
          <h3 className="text-lg font-semibold text-[#3E2723]">Leave a Review</h3>
          <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="reviewer-name" className="block text-xs font-medium text-[#3E2723]">
                Your Name
              </label>
              <input
                id="reviewer-name"
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Mary Chepkoech"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#3E2723]">Rating</span>
              <div className="mt-1.5 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer rounded-md p-1 transition-transform hover:scale-110"
                    aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        star <= rating
                          ? 'fill-[#FFD54F] text-[#FFD54F]'
                          : 'text-[#3E2723]/25'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review-comment" className="block text-xs font-medium text-[#3E2723]">
                Your Review
              </label>
              <textarea
                id="review-comment"
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about the flavor, frosting, and presentation..."
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            {reviewError && (
              <p className="text-xs font-medium text-[#C2185B]">{reviewError}</p>
            )}
            {reviewSuccess && (
              <p className="rounded-lg bg-[#64FFDA]/25 px-3 py-2 text-xs font-medium text-[#3E2723]">
                Thank you! Your review has been published.
              </p>
            )}

            <button
              type="submit"
              disabled={reviewSubmitting}
              className="w-full cursor-pointer rounded-xl bg-[#3E2723] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5D4037] disabled:opacity-60"
            >
              {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
