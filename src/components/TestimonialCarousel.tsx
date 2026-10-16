import { useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "You won't find anyone who has a deeper, more genuine passion for change than Curium. They focus on implementing in a way that is always in the best interests of the people. It's Change done the right way, which is extremely hard to do.",
    author: 'Matt Hemming',
    role: 'Customer Experience Director',
    company: 'Waterlogic',
  },
  {
    quote:
      "Curium don't just consult — they embed. Our teams emerged from the engagement not just with better processes, but with the confidence and ownership to keep improving long after the project closed.",
    author: 'James & Andy Farrow',
    role: 'Founding Partners',
    company: 'Curium Solutions',
  },
  {
    quote:
      "What sets Curium apart is their unwavering commitment to people-first delivery. They understood that real transformation happens when people own the change, not when it's imposed on them.",
    author: 'Curium Solutions',
    role: 'Our Approach',
    company: 'Curium',
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  return (
    <section
      className="py-20 sm:py-28 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-4">
            <Quote className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-xs font-semibold tracking-wider uppercase">
              Client Voices
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What Our Partners Say
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Slide track */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="rounded-2xl bg-navy-800/50 border border-navy-700 p-8 sm:p-12 text-center">
                    {/* Large quote icon */}
                    <Quote className="w-10 h-10 text-teal-500/30 mx-auto mb-6" />

                    {/* Quote text */}
                    <p className="font-display text-lg sm:text-2xl text-white leading-relaxed font-medium text-balance">
                      &ldquo;{t.quote}&rdquo;
                    </p>

                    {/* Divider */}
                    <div className="mt-8 mb-6 flex items-center justify-center gap-3">
                      <div className="h-px w-12 bg-navy-600" />
                      <div className="w-2 h-2 rounded-full bg-teal-500" />
                      <div className="h-px w-12 bg-navy-600" />
                    </div>

                    {/* Author */}
                    <div>
                      <p className="font-display font-bold text-white text-base">
                        {t.author}
                      </p>
                      <p className="text-sm text-teal-300 mt-1">{t.role}</p>
                      <p className="text-xs text-navy-300 mt-0.5">{t.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute top-1/2 -translate-y-1/2 -left-2 sm:-left-6 w-11 h-11 rounded-full bg-navy-800 hover:bg-navy-700 border border-navy-600 flex items-center justify-center text-navy-200 hover:text-teal-300 transition-all shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 -translate-y-1/2 -right-2 sm:-right-6 w-11 h-11 rounded-full bg-navy-800 hover:bg-navy-700 border border-navy-600 flex items-center justify-center text-navy-200 hover:text-teal-300 transition-all shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === current
                  ? 'w-8 h-2 bg-teal-500'
                  : 'w-2 h-2 bg-navy-600 hover:bg-navy-500'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
