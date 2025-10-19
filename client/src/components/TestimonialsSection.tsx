import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import CTASection from "@/components/CTASection";
import communityImage from '@assets/image_1760760425811.png';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "lb ben johnston",
      text: "Today marks my 75th visit, been going regularly this year. I've been challenged but also empowered each week do to the best I can. It's been great to have a gym that's structured for me, each day it's slightly different and I can push myself where possible. On top of that, there's always a staff member here to help guide me if I'm doing things wrong or need to challenge myself more. It's not the cheapest but I've gotten so much out of it. Here's to visit 100 in the future.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Tom Danieluk",
      text: "UBX has completely changed my life. I tried numerous different ways to exercise with varying results, always struggling to persist. I tried UBX once and knew I found my gym for life. What sets UBX apart is the atmosphere and pre-set workout regimes. It's not your typical gym. Every session is different and unique, so it never gets boring. Start times are flexible so it fits my busy schedule very well. The trainers are awesome and always willing to offer advice, their boxing training skills are outstanding, and they somehow always know exactly when you need that little extra push. I've lost 25 kg, gained strength I didn't know I had, and found a community that genuinely motivates me to keep pushing. I highly recommend you try it, you'll get hooked for sure.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Karyn Lohse",
      text: "UBX Southbank has such a good energy the moment you walk in – friendly, welcoming, and upbeat. The staff are absolutely awesome – super encouraging and always up for a chat or to help with technique. It never feels intimidating, just really motivating. I love the flexibility – no contracts, no set class times – you can literally walk in and start training when it suits you. That makes it so easy to stay consistent, especially with how busy life gets. The location is perfect too, just a short walk from the Cultural Centre busway and South Brisbane train station. If you're after a fun, supportive and convenient gym with a great community feel – this is it!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Christine Matheson",
      text: "I absolutely love coming to this gym as it offers the perfect combination of gym fitness and boxing skills without having to get into a ring. The vibe is upbeat and the trainers are welcoming and skilled. The training area is spacious and super clean. And you can train any time with extended access. I always leave feeling happier and stronger! Thanks Sushil for creating such a wonderful fitness destination!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Cheryl Smith",
      text: "UBX South Brisbane was the perfect find for us. Absolutely love training here! The gym is always clean and tidy, with great facilities that make every session enjoyable. The team is incredibly supportive and attentive, always ready to help and offer guidance when needed. From the moment we joined, we felt welcomed and encouraged to hit our fitness goals. Suchil responds quickly to any enquiries and we found the flexible and affordable pricing options are a huge bonus, making it accessible for anyone looking to stay consistent with their training. UBX Southbank is the place to be, the energy, support, and the overall vibe are unmatched.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Simon S",
      text: "This gym is absolutely amazing! The service here is top-notch, and the trainers are incredibly supportive and knowledgeable. The workouts are challenging yet enjoyable, and the results speak for themselves. I've never felt stronger or more motivated! With their flexible schedule and personalized boxing approach, I know I'll never need another gym. Highly recommend to anyone looking to achieve their fitness goals!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Sean O'Connor",
      text: "Love this place! Been a member at UBX for over 2 years and over 200 visits. After trying other gyms this is only one that has kept me consistent. Each day is a different workout, working closely one on one with coaches. 45mins and get total workout. Best part for me is arriving on my schedule and just jumping into a round with no set class times. Various workshops are held to enhance boxing skills and overall health. Great to be celebrated with milestones from the team.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Emelie Boström Hoppa",
      text: "I have been a member here for 2+ years. Becoming a member at UBX Southbank has been life changing for me. It's a great motivation and a lovely atmosphere. The trainers and the owner are always there to support you to do your best. I Would 100% recommend anyone to join this gym if you are looking to improve your boxing skills and have fun while you're training!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Sunny Jun",
      text: "Best gym ever. I have been a member over three months. Instructors are super friendly and have great couching skills. I enjoy going there and learning boxing and strength. Plus gym members are very friendly as well. So grateful I found the gym I like.",
      rating: 5,
      date: "2024",
    },
    {
      name: "Alisha Hogg",
      text: "Couldn't recommend UBX more! I always look forward to going and it really is a friendly, motivating and buzzing environment. The coaches are amazing and couldn't ask for a better atmosphere!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Francesco Armentano",
      text: "It's a community that welcomes you and helps you build skills, form, confidence, motivation and discipline. You also get fit in the process!",
      rating: 5,
      date: "2024",
    },
    {
      name: "Keonee Cho",
      text: "Excellent trainers, along with always clean facilities! They pay attention to the members and provide detailed alternatives for exercises, which has been very helpful for my workouts!",
      rating: 5,
      date: "2024",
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
            Recent Google Reviews • 2024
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
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="p-6 border-card-border hover:shadow-lg transition-shadow w-80 sm:w-96 flex-shrink-0"
                  data-testid={`testimonial-${index}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-green-accent text-green-accent" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{testimonial.date}</span>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm min-h-[120px]">
                    "{testimonial.text}"
                  </p>
                  <p className="font-bold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">Google Review</p>
                </Card>
              ))}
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
          <p className="text-center text-muted-foreground mt-2">— Tom Danieluk, Member</p>
        </Card>

        <CTASection 
          title="Become Part of Our Community"
          subtitle="Join hundreds of South Brisbane members who've transformed their lives with UBX."
        />
      </div>
    </section>
  );
}
