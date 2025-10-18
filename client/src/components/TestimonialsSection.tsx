import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import CTASection from "@/components/CTASection";
import communityImage from '@assets/image_1760760425811.png';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Courtney Lane",
      text: "Cannot recommend this gym enough!! I've been going since July 2019 and have already lost almost 35kg!! The workout is fun and gradeable. I started 7 weeks post cesarean and the trainers were so knowledgeable in how to modify the exercises for me. Now my overall fitness and especially core strength is stronger than it has ever been before! The club is like a family, we all support each other and want each other to succeed. Truly an oasis in this crazy world. I wouldn't train anywhere else.",
      rating: 5,
    },
    {
      name: "Adam Evans",
      text: "Absolutely love coming to UBX!! I have never been able to enjoy going to the gym but since starting here I haven't been able to stop. The coaches are all amazing, the facility has great equipment, and the preselected workouts make it super easy especially for newcomers like myself. The coaches are always there helping with technique and motivating you to be the best you can be, then add in the challenges throughout the year and you'll always have something to work towards. 10/10 couldn't recommend it more!",
      rating: 5,
    },
    {
      name: "Lara Rangitaawa",
      text: "Best gym I've been to. And I've been around haha. I'm always so excited to hit the gym before or after work. The team make it so enjoyable and it's become an addiction!",
      rating: 5,
    },
    {
      name: "Todd Proctor",
      text: "Big appreciation for Khoa and UBX South Brisbane. Had a great session this morning, the energy and atmosphere created by Khoa made it a fun and motivating workout.",
      rating: 5,
    },
    {
      name: "Amy Mother of Doggo",
      text: "Literally the BEST GYM experience I've ever had. The trainers are engaging and enthusiastic. It's such a welcoming and encouraging place to train no matter where you're at in your fitness journey. Would recommend/10",
      rating: 5,
    },
    {
      name: "Tim Boughton",
      text: "Great place to train, helpful staff and easy location. Highly recommended.",
      rating: 5,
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
        </div>

        <div className="mb-8 sm:mb-12 lg:mb-16">
          <img
            src={communityImage}
            alt="UBX Community Training Together"
            className="w-full rounded-xl sm:rounded-2xl shadow-2xl max-h-72 sm:max-h-96 object-cover object-[center_35%]"
            data-testid="img-community"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 border-card-border hover:shadow-lg transition-shadow"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-green-accent text-green-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-6">
                "{testimonial.text}"
              </p>
              <p className="font-bold text-sm">{testimonial.name}</p>
              <p className="text-xs text-muted-foreground">UBX South Brisbane</p>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-8 bg-primary/5 border-l-4 border-primary max-w-3xl mx-auto">
          <p className="text-lg font-semibold text-center">
            "The club is like a family, we all support each other and want each other to succeed."
          </p>
          <p className="text-center text-muted-foreground mt-2">— Courtney Lane, 35kg transformation</p>
        </Card>

        <CTASection 
          title="Become Part of Our Community"
          subtitle="Join hundreds of South Brisbane members who've transformed their lives with UBX."
        />
      </div>
    </section>
  );
}
