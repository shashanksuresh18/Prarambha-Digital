import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStore } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  subject: z.string().min(5, "Subject is required"),
  message: z.string().min(10, "Message is required"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const { addLead } = useStore();
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactFormData) => {
    addLead({
      type: "General",
      name: data.name,
      email: data.email,
      phone: data.phone,
      details: {
        subject: data.subject,
        message: data.message
      }
    });
    
    toast({
      title: "Message Sent",
      description: "We have received your message and will contact you shortly.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-heading mb-4">Contact Us</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Have a question or want to start a project? We are here to help. Reach out to us through any of the channels below.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="text-center shadow-lg border-none">
            <CardContent className="p-8 space-y-4">
              <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Call Us</h3>
                <p className="text-muted-foreground">+91 96060 90660</p>
              </div>
            </CardContent>
          </Card>
          <Card className="text-center shadow-lg border-none">
            <CardContent className="p-8 space-y-4">
              <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Email Us</h3>
                <p className="text-muted-foreground">praarambh.infra1@gmail.com</p>
              </div>
            </CardContent>
          </Card>
          <Card className="text-center shadow-lg border-none">
            <CardContent className="p-8 space-y-4">
              <div className="mx-auto h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Instagram className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Follow Us</h3>
                <a href="https://instagram.com/praarambh_infrastructures" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  @praarambh_infrastructures
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-bold font-heading mb-6">Send us a Message</h2>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" {...form.register("name")} />
                  {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" {...form.register("phone")} />
                  {form.formState.errors.phone && <span className="text-red-500 text-xs">{form.formState.errors.phone.message}</span>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...form.register("email")} />
                {form.formState.errors.email && <span className="text-red-500 text-xs">{form.formState.errors.email.message}</span>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" {...form.register("subject")} />
                {form.formState.errors.subject && <span className="text-red-500 text-xs">{form.formState.errors.subject.message}</span>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" {...form.register("message")} className="min-h-[150px]" />
                {form.formState.errors.message && <span className="text-red-500 text-xs">{form.formState.errors.message.message}</span>}
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary text-white">Send Message</Button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold font-heading mb-6">Our Location</h2>
              <Card className="overflow-hidden h-[400px] flex items-center justify-center bg-slate-100">
                  <p className="text-muted-foreground">Map Integration Placeholder</p>
                  {/* In a real app, embed Google Maps iframe here */}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
