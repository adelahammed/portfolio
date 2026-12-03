import { useEffect, useState } from "react";
import { HiOutlineSparkles, HiStar, HiX } from "react-icons/hi";
import { reviewsData, quoteMark } from "../data/reviews";

const ReviewCard = ({ review, clamp = false }) => (
  <div className="group relative bg-[#0b0f19]/90 backdrop-blur-sm border border-gray-800/80 hover:border-[#008efb]/50 rounded-2xl p-6 shadow-xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-5">
    {/* Top Quote & Rating */}
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <img
          src={quoteMark}
          alt=""
          aria-hidden="true"
          className="w-7 h-7 opacity-80"
        />
        <div
          className="flex items-center gap-0.5 text-amber-400 text-sm"
          aria-label="5 out of 5 stars"
        >
          <HiStar />
          <HiStar />
          <HiStar />
          <HiStar />
          <HiStar />
        </div>
      </div>

      <p
        className={`text-sm text-gray-300 italic leading-relaxed ${
          clamp ? "line-clamp-5" : ""
        }`}
      >
        "{review.quote}"
      </p>
    </div>

    {/* Author Footer */}
    <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-11 h-11 rounded-full overflow-hidden border border-gray-700 bg-[#101626] shrink-0 flex items-center justify-center">
          <img
            src={review.avatar}
            alt={review.name}
            loading="lazy"
            className={
              review.isDefaultAvatar
                ? "w-6 h-6 object-contain opacity-80 invert"
                : "w-full h-full object-cover"
            }
          />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-white truncate group-hover:text-[#008efb] transition-colors">
            {review.name}
          </h4>
          <div className="flex items-center gap-1.5 mt-0.5">
            <img
              src={review.flag}
              alt={review.country}
              loading="lazy"
              className="w-4 h-4 rounded-xs object-contain shrink-0"
            />
            <span className="text-xs text-gray-400 truncate">
              {review.country}
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Hover Accent Line */}
    <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#008efb] to-[#b16cea] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
  </div>
);

const ClientReviews = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const featuredReviews = reviewsData.slice(0, 9);

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-12 w-80 h-80 bg-[#008efb]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-12 w-80 h-80 bg-[#b16cea]/10 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#008efb]/10 border border-[#008efb]/30 text-[#008efb] text-xs font-semibold uppercase tracking-wider">
          <HiOutlineSparkles className="text-[#008efb] text-sm" />
          <span>Client Testimonials</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Client{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#008efb] to-[#b16cea]">
            Reviews
          </span>
        </h2>

        <p className="text-base sm:text-lg text-gray-400">
          Trusted by founders, agencies, and businesses worldwide with
          consistent 5-star feedback and long-term partnerships.
        </p>
      </div>

      {/* 9 Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredReviews.map((review) => (
          <ReviewCard key={review.id} review={review} clamp />
        ))}
      </div>

      {/* See All Reviews Button */}
      <div className="mt-12 text-center">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#008efb] to-[#b16cea] hover:opacity-95 text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-[#008efb]/25 hover:shadow-xl hover:shadow-[#008efb]/35 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span>See All Reviews ({reviewsData.length})</span>
        </button>
      </div>

      {/* All Reviews Modal Popup */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-reviews-title"
        >
          <div
            className="relative w-full max-w-6xl max-h-[88vh] bg-[#07090e] border border-gray-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-[#0b0f19] border-b border-gray-800">
              <div>
                <h3
                  id="all-reviews-title"
                  className="text-xl sm:text-2xl font-extrabold text-white"
                >
                  All Client Reviews{" "}
                  <span className="text-sm font-mono font-semibold text-[#008efb] ml-1">
                    ({reviewsData.length})
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                  Verified feedback from global clients across North America,
                  Europe, Asia, and Africa.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close reviews modal"
                className="w-10 h-10 rounded-xl bg-[#101626] border border-gray-800 hover:border-[#008efb]/50 text-gray-300 hover:text-white flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <HiX className="text-xl" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-6sm:p-8">
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
                {reviewsData.map((review) => (
                  <div key={review.id} className="mb-4 break-inside-avoid">
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ClientReviews;
