import { useRoute } from "wouter";
import { useStore } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";

const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  message: z.string().optional()
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function ProjectDetailPage() {
  const [, params] = useRoute("/projects/:id");
  const { projects, addLead } = useStore();
  const { toast } = useToast();
  
  const project = projects.find(p => p.id === params?.id);

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema)
  });

  const onSubmit = (data: QuoteFormData) => {
    addLead({
      type: "Project",
      name: data.name,
      email: data.email,
      phone: data.phone,
      details: {
        projectId: project?.id,
        projectTitle: project?.title,
        message: data.message
      }
    });
    
    toast({
      title: "Quote Requested",
      description: "We have received your request and will contact you shortly.",
    });
    form.reset();
  };

  if (!project) return <div className="p-20 text-center">Project not found</div>;

  return (
    <div className="min-h-screen pt-20 pb-12">
       {/* Hero for project */}
       <div className="relative h-[60vh]">
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white container mx-auto">
            <Link href="/projects">
              <Button variant="link" className="text-white/80 hover:text-white p-0 mb-4 h-auto">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
              </Button>
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="bg-secondary text-white px-3 py-1 rounded text-sm font-bold uppercase tracking-wider mb-2 inline-block">
                  {project.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold font-heading">{project.title}</h1>
                <div className="flex items-center gap-2 mt-2 text-white/80">
                  <MapPin className="h-4 w-4" /> {project.location}
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white shadow-lg">
                    Request Quote for this Project
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Request Quote: {project.title}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" {...form.register("name")} />
                      {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" {...form.register("email")} />
                      {form.formState.errors.email && <span className="text-red-500 text-xs">{form.formState.errors.email.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" {...form.register("phone")} />
                      {form.formState.errors.phone && <span className="text-red-500 text-xs">{form.formState.errors.phone.message}</span>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message (Optional)</Label>
                      <Textarea id="message" {...form.register("message")} />
                    </div>
                    <Button type="submit" className="w-full bg-secondary text-white">Submit Request</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
       </div>

       <div className="container mx-auto px-4 py-12">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold font-heading mb-4">About the Project</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.description}
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Designed with modern aesthetics and functionality in mind, {project.title} represents our commitment to quality. Every aspect of this project has been carefully planned to ensure comfort, durability, and Vastu compliance.
                </p>
              </section>
              
              <section>
                <h2 className="text-2xl font-bold font-heading mb-4">Key Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4">Project Overview</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">Status</span>
                      <span className="font-medium text-green-600">Completed</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium">{project.location}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">Type</span>
                      <span className="font-medium">{project.category}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="bg-primary/5 p-6 rounded-xl border border-primary/20">
                <h3 className="font-bold text-lg mb-2 text-primary">Interested in a similar project?</h3>
                <p className="text-sm text-muted-foreground mb-4">Contact us today to discuss your requirements and get a free quote.</p>
                <Link href="/contact">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">Contact Us</Button>
                </Link>
              </div>
            </div>
         </div>
       </div>
    </div>
  );
}
