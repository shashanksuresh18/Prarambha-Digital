import { useStore } from "@/lib/db";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, MessageSquarePlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

const testimonialSchema = z.object({
  name: z.string().min(2, "Name is required"),
  location: z.string().min(2, "Location is required"),
  content: z.string().min(10, "Please write at least 10 characters"),
  rating: z.coerce.number().min(1).max(5)
});

type TestimonialForm = z.infer<typeof testimonialSchema>;

export default function TestimonialsPage() {
  const { testimonials, addTestimonial } = useStore();
  const { toast } = useToast();

  const form = useForm<TestimonialForm>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      rating: 5
    }
  });

  const onSubmit = (data: TestimonialForm) => {
    addTestimonial(data);
    toast({
      title: "Thank you!",
      description: "Your testimonial has been added.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center py-12">
          <h1 className="text-4xl font-bold font-heading mb-4 text-slate-900">Client Stories</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Hear from our satisfied customers who have trusted Prarambha Infrastructures with their dream projects.
          </p>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-secondary text-white hover:bg-secondary/90 shadow-lg">
                <MessageSquarePlus className="mr-2 h-4 w-4" /> Share Your Experience
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Write a Testimonial</DialogTitle>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label>Your Name</Label>
                  <Input {...form.register("name")} placeholder="John Doe" />
                  {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input {...form.register("location")} placeholder="e.g. Whitefield, Bangalore" />
                  {form.formState.errors.location && <span className="text-red-500 text-xs">{form.formState.errors.location.message}</span>}
                </div>
                <div className="space-y-2">
                  <Label>Rating (1-5)</Label>
                  <Input type="number" {...form.register("rating")} min="1" max="5" />
                </div>
                <div className="space-y-2">
                  <Label>Your Review</Label>
                  <Textarea {...form.register("content")} placeholder="Share your experience..." />
                  {form.formState.errors.content && <span className="text-red-500 text-xs">{form.formState.errors.content.message}</span>}
                </div>
                <Button type="submit" className="w-full bg-secondary text-white">Submit Review</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.id} className="bg-white hover:shadow-lg transition-all">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < t.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}`} 
                    />
                  ))}
                </div>
                <p className="italic text-slate-600 mb-6 relative z-10">
                  <span className="text-4xl text-slate-200 absolute -top-4 -left-2 -z-10">"</span>
                  {t.content}
                </p>
                <div className="border-t pt-4">
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
