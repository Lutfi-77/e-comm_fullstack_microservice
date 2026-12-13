import { Star, ThumbsUp, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { Button } from '~/components/ui/button';
function Review() {
  // Dummy data review - bisa dipindahkan ke types/mocks tersendiri nanti
  const REVIEW_SUMMARY = {
    average: 4.8,
    total: 128,
    breakdown: [
      { stars: 5, count: 96, percent: 75 },
      { stars: 4, count: 20, percent: 16 },
      { stars: 3, count: 8, percent: 6 },
      { stars: 2, count: 3, percent: 2 },
      { stars: 1, count: 1, percent: 1 },
    ],
  };

  const DUMMY_REVIEWS = [
    {
      id: 'rev-1',
      name: 'Budi Pratama',
      avatar:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      rating: 5,
      date: '2 hari lalu',
      variant: 'Size: 42, Color: White/Blue',
      comment:
        'Kualitas sepatunya mantap banget! Original, sol empuk, dan jahitan sangat rapi. Pengiriman juga cepat sampai hanya 2 hari. Sangat recommended buat sehari-hari!',
      helpfulCount: 14,
      images: [
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=300&auto=format&fit=crop&q=80',
      ],
    },
    {
      id: 'rev-2',
      name: 'Siti Rahmawati',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      rating: 5,
      date: '1 minggu lalu',
      variant: 'Size: 39, Color: White/Blue',
      comment:
        'Bagus banget, ukurannya pas di kaki (true to size). Warnanya sesuai dengan foto produk. Packing kardus tebal dan aman tanpa penyok.',
      helpfulCount: 8,
      images: [],
    },
    {
      id: 'rev-3',
      name: 'Dimas Anggara',
      avatar:
        'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
      rating: 4,
      date: '2 minggu lalu',
      variant: 'Size: 43, Color: White/Blue',
      comment:
        'Overall oke banget untuk harga segini. Cuma pengiriman dari ekspedisinya agak telat sehari, tapi produknya aman dan tidak ada cacat.',
      helpfulCount: 3,
      images: [],
    },
  ];
  return (
    <section className="mt-12 border-t pt-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold tracking-tight">Ulasan Pembeli</h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Ulasan nyata dari pembeli yang sudah melakukan transaksi
          </p>
        </div>
        <Button
          variant="outline"
          className="flex items-center gap-2 self-start sm:self-auto rounded-none"
        >
          <MessageSquarePlus className="w-4 h-4" />
          Tulis Ulasan
        </Button>
      </div>

      {/* Rating Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 p-6 border rounded-lg bg-card/40 mb-8">
        {/* Average Rating Left */}
        <div className="flex flex-col items-center justify-center border-b md:border-b-0 md:border-r md:pr-6 pb-6 md:pb-0">
          <span className="text-5xl font-black">{REVIEW_SUMMARY.average}</span>
          <div className="flex items-center gap-1 my-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(REVIEW_SUMMARY.average)
                    ? 'text-amber-500 fill-amber-500'
                    : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {REVIEW_SUMMARY.total} Ulasan terverifikasi
          </p>
        </div>

        {/* Breakdown Bars Right */}
        <div className="flex flex-col justify-center gap-2">
          {REVIEW_SUMMARY.breakdown.map((item) => (
            <div key={item.stars} className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1 w-14 shrink-0">
                <span className="font-medium">{item.stars}</span>
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              </div>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <span className="w-10 text-right text-xs text-muted-foreground">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Button size="sm" className="rounded-full text-xs h-8">
          Semua ({REVIEW_SUMMARY.total})
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs h-8"
        >
          Dengan Foto (2)
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs h-8"
        >
          5 Bintang (96)
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs h-8"
        >
          4 Bintang (20)
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="rounded-full text-xs h-8"
        >
          1-3 Bintang (12)
        </Button>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {DUMMY_REVIEWS.map((review) => (
          <div
            key={review.id}
            className="border-b pb-6 last:border-b-0 space-y-3"
          >
            {/* Reviewer Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-semibold text-sm">{review.name}</h4>
                    <span className="inline-flex items-center gap-0.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      Terverifikasi
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {review.variant}
                  </p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">
                {review.date}
              </span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'text-amber-500 fill-amber-500'
                      : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            {/* Comment text */}
            <p className="text-sm leading-relaxed text-foreground/90">
              {review.comment}
            </p>

            {/* Review Images if any */}
            {review.images.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {review.images.map((imgUrl, idx) => (
                  <img
                    key={idx}
                    src={imgUrl}
                    alt={`Review photo ${idx + 1}`}
                    className="w-20 h-20 object-cover rounded-md border hover:opacity-90 cursor-pointer transition-opacity"
                  />
                ))}
              </div>
            )}

            {/* Helpful footer */}
            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                Membantu ({review.helpfulCount})
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load more button */}
      <div className="mt-8 text-center">
        <Button variant="outline" className="rounded-none px-6">
          Muat Lebih Banyak Ulasan
        </Button>
      </div>
    </section>
  );
}

export default Review;
