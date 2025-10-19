import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Star, ChevronDown, ChevronUp } from "lucide-react";
import CTASection from "@/components/CTASection";
import communityImage from '@assets/image_1760760425811.png';

export default function TestimonialsSection() {
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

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
      date: "July 31, 2025",
    },
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 bg-background scroll-mt-20">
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
          <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6">
            <div className="flex gap-4 sm:gap-6 min-w-max">
              {testimonials.map((testimonial, index) => {
                const isExpanded = expandedCards.has(index);
                const isLongReview = testimonial.text.length > 150;
                
                return (
                  <Card
                    key={index}
                    className="p-5 border-card-border hover:shadow-lg transition-all w-80 sm:w-96 flex-shrink-0"
                    data-testid={`testimonial-${index}`}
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
                        onClick={() => toggleExpanded(index)}
                        className="flex items-center gap-1 text-xs text-green-accent hover:text-green-accent/80 font-semibold mb-3 transition-colors"
                        data-testid={`button-expand-${index}`}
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
          </div>
          <div className="text-center mt-4 text-sm text-muted-foreground">
            ← Scroll to see more reviews →
          </div>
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
