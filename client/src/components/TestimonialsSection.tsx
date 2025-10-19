import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import communityImage from '@assets/image_1760760425811.png';

export default function TestimonialsSection() {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [currentPage, setCurrentPage] = useState(0);

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedCards(newExpanded);
  };

  const testimonials = [
    {
      name: "Akihisa T.",
      text: "Visited from UBX Japan! Great hospitality, clean gym, great coaches, so lovery.",
      rating: 5,
      date: "October 17, 2025",
    },
    {
      name: "Jaeyi L.",
      text: "The best gym in my life!! Thank you All",
      rating: 5,
      date: "October 9, 2025",
    },
    {
      name: "Ben J.",
      text: "Today marks my 75th visit, been going regularly this year. I've been challenged but also empowered each week do to the best I can. It's been great to have a gym that's structured for me, each day it's slightly different and I can push myself where possible. On top of that, there's always a staff member here to help guide me if I'm doing things wrong or need to challenge myself more. It's not the cheapest but I've gotten so much out of it. Here's to visit 100 in the future.",
      rating: 5,
      date: "September 5, 2025",
    },
    {
      name: "Tom D.",
      text: "UBX has completely changed my life. I tried numerous different ways to exercise with varying results, always struggling to persist. I tried UBX once and knew I found my gym for life. What sets UBX apart is the atmosphere and pre-set workout regimes. It's not your typical gym. Every session is different and unique, so it never gets boring. Start times are flexible so it fits my busy schedule very well. The trainers are awesome and always willing to offer advice, their boxing training skills are outstanding, and they somehow always know exactly when you need that little extra push. I've lost 25 kg, gained strength I didn't know I had, and found a community that genuinely motivates me to keep pushing. I highly recommend you try it, you'll get hooked for sure.",
      rating: 5,
      date: "August 29, 2025",
    },
    {
      name: "Joshua P.",
      text: "Very welcoming culture. Great cardio workout as well. 100% reccomend coming down and giving it a try",
      rating: 5,
      date: "August 14, 2025",
    },
    {
      name: "Kris W.",
      text: "Great friendly and very professional gym. Sush is so encouraging and keeps me coming back! Definitely recommend UBX Southbank.",
      rating: 5,
      date: "August 8, 2025",
    },
    {
      name: "Francesco A.",
      text: "It's a community that welcomes you and helps you build skills, form, confidence, motivation and discipline. You also get fit in the process!",
      rating: 5,
      date: "August 8, 2025",
    },
    {
      name: "Geraint H.",
      text: "Back at ubox after a break. Loving the flexibility of coming in between my shift. Great place to work out",
      rating: 5,
      date: "August 5, 2025",
    },
    {
      name: "Karyn L.",
      text: "UBX Southbank has such a good energy the moment you walk in – friendly, welcoming, and upbeat. The staff are absolutely awesome – super encouraging and always up for a chat or to help with technique. It never feels intimidating, just really motivating. I love the flexibility – no contracts, no set class times – you can literally walk in and start training when it suits you. That makes it so easy to stay consistent, especially with how busy life gets. The location is perfect too, just a short walk from the Cultural Centre busway and South Brisbane train station. If you're after a fun, supportive and convenient gym with a great community feel – this is it!",
      rating: 5,
      date: "June 26, 2025",
    },
    {
      name: "Christine M.",
      text: "I absolutely love coming to this gym as it offers the perfect combination of gym fitness and boxing skills without having to get into a ring. The vibe is upbeat and the trainers are welcoming and skilled. The training area is spacious and super clean. And you can train any time with extended access. I always leave feeling happier and stronger! Thanks Sushil for creating such a wonderful fitness destination!",
      rating: 5,
      date: "April 11, 2025",
    },
    {
      name: "E. A.",
      text: "I have loved my time at UBX! 10/10 recommend and will definitely be back!",
      rating: 5,
      date: "April 10, 2025",
    },
    {
      name: "Cheryl S.",
      text: "UBX South Brisbane was the perfect find for us. Absolutely love training here! The gym is always clean and tidy, with great facilities that make every session enjoyable. The team is incredibly supportive and attentive, always ready to help and offer guidance when needed. From the moment we joined, we felt welcomed and encouraged to hit our fitness goals. Suchil responds quickly to any enquiries and we found the flexible and affordable pricing options are a huge bonus, making it accessible for anyone looking to stay consistent with their training. UBX Southbank is the place to be, the energy, support, and the overall vibe are unmatched.",
      rating: 5,
      date: "April 8, 2025",
    },
    {
      name: "Keonee C.",
      text: "Excellent trainers, along with always clean facilities! They pay attention to the members and provide detailed alternatives for exercises, which has been very helpful for my workouts!",
      rating: 5,
      date: "April 1, 2025",
    },
    {
      name: "Liam M.",
      text: "Lovely vibes, great staff, free boxing wraps, who could ask for more?",
      rating: 5,
      date: "March 24, 2025",
    },
    {
      name: "Naomi S.",
      text: "UBX is one of a kind. Sush and Leo are very hands on towards everyone. Keeps you motivated all the time. Incorporating boxing keeps you up on your toes. 5 stars for the team.",
      rating: 5,
      date: "February 20, 2025",
    },
    {
      name: "Quirky M.",
      text: "Excellent gym, very supportive trainers.",
      rating: 5,
      date: "February 11, 2025",
    },
    {
      name: "Simon S.",
      text: "This gym is absolutely amazing! The service here is top-notch, and the trainers are incredibly supportive and knowledgeable. The workouts are challenging yet enjoyable, and the results speak for themselves. I've never felt stronger or more motivated! With their flexible schedule and personalized boxing approach, I know I'll never need another gym. Highly recommend to anyone looking to achieve their fitness goals!",
      rating: 5,
      date: "December 22, 2024",
    },
    {
      name: "Grant",
      text: "Great environment and trainers, perfect location",
      rating: 5,
      date: "October 29, 2024",
    },
    {
      name: "Witt L.",
      text: "I really like this, all the coaches are very kind, and I fell in love with boxing here.",
      rating: 5,
      date: "October 14, 2024",
    },
    {
      name: "Danielle S.",
      text: "Lovely team at UBX south brisbane. Fun training program and trainers were very helpful and friendly. Highly recommend!",
      rating: 5,
      date: "September 4, 2024",
    },
    {
      name: "Luke B.",
      text: "Great place to work out! Friendly and professional staff and a great atmosphere. Hard to beat",
      rating: 5,
      date: "August 31, 2024",
    },
    {
      name: "Sean O.",
      text: "Love this place! Been a member at UBX for over 2 years and over 200 visits. After trying other gyms this is only one that has kept me consistent. Each day is a different workout, working closely one on one with coaches. 45mins and get total workout. Best part for me is arriving on my schedule and just jumping into a round with no set class times. Various workshops are held to enhance boxing skills and overall health. Great to be celebrated with milestones from the team.",
      rating: 5,
      date: "August 30, 2024",
    },
    {
      name: "Emelie B.",
      text: "I have been a member here for 2+ years. Becoming a member at UBX Southbank has been life changing for me. It's a great motivation and a lovely atmosphere. The trainers and the owner are always there to support you to do your best. I Would 100% recommend anyone to join this gym if you are looking to improve your boxing skills and have fun while you're training!",
      rating: 5,
      date: "August 22, 2024",
    },
    {
      name: "Mike L.",
      text: "Completely new to boxing but the coaches are super nice and helpful, they encourage you all the time and help with anything. The training program is great too!",
      rating: 5,
      date: "August 19, 2024",
    },
    {
      name: "Alisha H.",
      text: "Couldn't recommend UBX more! I always look forward to going and it really is a friendly, motivating and buzzing environment. The coaches are amazing and couldn't ask for a better atmosphere!",
      rating: 5,
      date: "August 11, 2024",
    },
    {
      name: "Sunny J.",
      text: "Best gym ever. I have been a member over three months. Instructors are super friendly and have great couching skills. I enjoy going there and learning boxing and strength. Plus gym members are very friendly as well. So grateful I found the gym I like.",
      rating: 5,
      date: "August 10, 2024",
    },
    {
      name: "Jake S.",
      text: "Amazing gym! Has everything you need everything set out for you no set class times so don't have to worry if your running behind! Great location and trainers are fantastic!",
      rating: 5,
      date: "August 8, 2024",
    },
  ];

  const REVIEWS_PER_PAGE = 9;
  const totalPages = Math.ceil(testimonials.length / REVIEWS_PER_PAGE);
  const startIndex = currentPage * REVIEWS_PER_PAGE;
  const endIndex = startIndex + REVIEWS_PER_PAGE;
  const currentTestimonials = testimonials.slice(startIndex, endIndex);

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black mb-3 sm:mb-4 px-2">
            SUCCESS STORIES
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Hear from our UBX South Brisbane community members who have transformed their lives.
          </p>
          <p className="text-sm text-green-accent font-semibold mt-2">
            Recent Google Reviews • 2025
          </p>
        </div>

        <div className="mb-8 sm:mb-12 lg:mb-16">
          <img
            src={communityImage}
            alt="UBX Community Training Together"
            className="w-full rounded-xl sm:rounded-2xl shadow-2xl max-h-72 sm:max-h-96 object-cover object-[center_35%]"
            data-testid="img-community"
          />
        </div>

        <div className="relative">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
            {currentTestimonials.map((testimonial, index) => {
              const globalIndex = startIndex + index;
              const isExpanded = expandedCards.has(globalIndex);
              const isLongReview = testimonial.text.length > 150;
              
              return (
                <Card
                  key={globalIndex}
                  className="p-5 border-card-border hover:shadow-lg transition-all"
                  data-testid={`testimonial-${globalIndex}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-green-accent text-green-accent" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                  </div>
                  
                  <div className="mb-3">
                    <p className={`text-muted-foreground leading-relaxed text-sm ${!isExpanded && isLongReview ? 'line-clamp-3' : ''}`}>
                      "{testimonial.text}"
                    </p>
                  </div>

                  {isLongReview && (
                    <button
                      onClick={() => toggleExpanded(globalIndex)}
                      className="flex items-center gap-1 text-xs text-green-accent hover:text-green-accent/80 font-semibold mb-3 transition-colors"
                      data-testid={`button-expand-${globalIndex}`}
                    >
                      {isExpanded ? (
                        <>
                          Show less <ChevronUp className="h-3 w-3" />
                        </>
                      ) : (
                        <>
                          Read more <ChevronDown className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  )}
                  
                  <p className="font-bold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </Card>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                data-testid="button-prev-reviews"
                className="hover-elevate"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`h-2 w-2 rounded-full transition-all ${
                      currentPage === i 
                        ? 'bg-green-accent w-8' 
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    data-testid={`button-page-${i}`}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                data-testid="button-next-reviews"
                className="hover-elevate"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          <p className="text-center mt-4 text-sm text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(endIndex, testimonials.length)} of {testimonials.length} reviews
          </p>
        </div>

        <Card className="mt-12 p-8 bg-primary/5 border-l-4 border-primary max-w-3xl mx-auto">
          <p className="text-lg font-semibold text-center">
            "UBX has completely changed my life. I've lost 25 kg, gained strength I didn't know I had, and found a community that genuinely motivates me to keep pushing."
          </p>
          <p className="text-center text-muted-foreground mt-2">— Tom D., Member</p>
        </Card>

        <CTASection 
          title="Become Part of Our Community"
          subtitle="Join hundreds of South Brisbane members who've transformed their lives with UBX."
        />
      </div>
    </section>
  );
}
