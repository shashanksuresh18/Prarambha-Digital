import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Home, Building2, Ruler, Star, Phone } from "lucide-react";
import heroImage from "@assets/generated_images/hero_background_of_modern_construction_site.png";
import { useStore } from "@/lib/db";

export default function HomePage() {
  const { testimonials, projects } = useStore();
  const featuredTestimonials = testimonials.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Construction Site" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/60" />
        </div>
        
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white tracking-tight">
              Building Dreams <br />
              <span className="text-secondary">Into Reality</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
              Expert Layout Designing, Building Construction, and Consultation services. 
              We bring precision, quality, and Vastu compliance to every project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/contact">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg h-14 px-8 shadow-xl shadow-secondary/20">
                  Request Quotation
                </Button>
              </Link>
              <Link href="/projects">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-lg h-14 px-8 backdrop-blur-sm">
                  View Projects
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Cards - Overlapping Hero */}
      <section className="relative z-20 -mt-20 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/projects">
              <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-none shadow-lg overflow-hidden group">
                <div className="h-2 bg-primary w-full" />
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Building2 className="h-6 w-6 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Construction Projects</h3>
                  <p className="text-muted-foreground text-sm">Residential, Commercial, and Layouts built with superior quality and timeline adherence.</p>
                  <div className="flex items-center text-primary font-medium text-sm pt-2">
                    View Projects <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/design">
              <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-none shadow-lg overflow-hidden group">
                <div className="h-2 bg-secondary w-full" />
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                    <Home className="h-6 w-6 text-secondary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Design Your Dream</h3>
                  <p className="text-muted-foreground text-sm">Custom floor plans, elevations, and interior designs tailored to your plot and preferences.</p>
                  <div className="flex items-center text-secondary font-medium text-sm pt-2">
                    Start Designing <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/vastu">
              <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-none shadow-lg overflow-hidden group">
                <div className="h-2 bg-primary w-full" />
                <CardContent className="p-8 space-y-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Ruler className="h-6 w-6 text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Vastu Consultation</h3>
                  <p className="text-muted-foreground text-sm">Harmonize your living space with expert Vastu shastra consultation for peace and prosperity.</p>
                  <div className="flex items-center text-primary font-medium text-sm pt-2">
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2 mb-4 text-slate-900">Featured Projects</h2>
            <p className="text-muted-foreground">Take a look at some of our recently completed and ongoing projects that showcase our commitment to excellence.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project) => (
              <motion.div key={project.id} variants={item}>
                <Link href={`/projects/${project.id}`}>
                  <div className="group rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all bg-white h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold font-heading mb-2">{project.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{project.description}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-sm font-medium text-slate-500">{project.location}</span>
                        <span className="text-primary font-medium text-sm flex items-center">
                          Details <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5">
                View All Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <span className="text-secondary font-bold tracking-wider uppercase text-sm">Why Choose Prarambha</span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900">Building With Integrity & Vision</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Expert Consultation</h4>
                    <p className="text-muted-foreground">Our team of experienced engineers and consultants guide you through every step.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Quality Assurance</h4>
                    <p className="text-muted-foreground">We use only premium materials and adhere to strict quality standards.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">On-Time Delivery</h4>
                    <p className="text-muted-foreground">We respect your time and ensure projects are completed within the promised timeline.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl opacity-50" />
              <img 
                src={heroImage} // Fallback to hero image for "Why Choose Us" visual
                alt="Construction Quality" 
                className="relative rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary font-bold text-xl">10+</div>
                  <div>
                    <p className="font-bold text-slate-900">Years of Experience</p>
                    <p className="text-xs text-muted-foreground">Delivering excellence since inception</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mt-2">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-slate-800 border-slate-700 text-slate-200">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-600"}`} />
                    ))}
                  </div>
                  <p className="italic mb-6 text-slate-300">"{testimonial.content}"</p>
                  <div>
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/testimonials">
              <Button variant="link" className="text-white hover:text-secondary">
                Read All Reviews <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-slate-900">Ready to Build Your Dream?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">Get a free consultation and quotation for your next project. We are just a call away.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white text-lg h-14 px-10 shadow-xl shadow-secondary/20">
                Get Quotation
              </Button>
            </Link>
             <a href="https://wa.me/919606090660" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-white hover:bg-green-50 text-green-600 border-green-200 text-lg h-14 px-10">
                <Phone className="mr-2 h-5 w-5" /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
