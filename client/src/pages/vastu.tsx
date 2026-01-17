import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStore } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Compass, Sparkles, Home, Building } from "lucide-react";
import vastuImage from "@assets/generated_images/vastu_consultation_concept.png";

const vastuSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Valid phone number required"),
  propertyType: z.string().min(1, "Please select property type"),
  concern: z.string().min(10, "Please describe your concern/requirement"),
});

type VastuFormData = z.infer<typeof vastuSchema>;

export default function VastuPage() {
  const { addLead } = useStore();
  const { toast } = useToast();

  const form = useForm<VastuFormData>({
    resolver: zodResolver(vastuSchema)
  });

  const onSubmit = (data: VastuFormData) => {
    addLead({
      type: "Vastu",
      name: data.name,
      email: data.email,
      phone: data.phone,
      details: {
        propertyType: data.propertyType,
        concern: data.concern
      }
    });
    
    toast({
      title: "Consultation Requested",
      description: "Our Vastu expert will contact you shortly to schedule the session.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Hero */}
      <div className="relative bg-orange-50 py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold">
              <Compass className="h-4 w-4" /> Vastu Shastra
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900">
              Harmonize Your Life <br />
              <span className="text-orange-600">With Ancient Wisdom</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Unlock prosperity, peace, and positive energy in your home and workplace with our expert Vastu consultation services. We combine traditional principles with modern living.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
              src={vastuImage} 
              alt="Vastu Consultation" 
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <Card className="hover:border-orange-200 hover:bg-orange-50/50 transition-colors cursor-default">
            <CardContent className="p-6 pt-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Home className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Residential Vastu</h3>
              <p className="text-sm text-muted-foreground">For new homes, apartments, and villas to ensure family harmony.</p>
            </CardContent>
          </Card>
          
          <Card className="hover:border-orange-200 hover:bg-orange-50/50 transition-colors cursor-default">
            <CardContent className="p-6 pt-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Vastu Remedies</h3>
              <p className="text-sm text-muted-foreground">Corrections for existing properties without major structural changes.</p>
            </CardContent>
          </Card>

          <Card className="hover:border-orange-200 hover:bg-orange-50/50 transition-colors cursor-default">
            <CardContent className="p-6 pt-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Commercial Vastu</h3>
              <p className="text-sm text-muted-foreground">For offices, shops, and factories to boost business growth.</p>
            </CardContent>
          </Card>

          <Card className="hover:border-orange-200 hover:bg-orange-50/50 transition-colors cursor-default">
            <CardContent className="p-6 pt-8 text-center space-y-4">
              <div className="mx-auto h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg">Vastu for Life</h3>
              <p className="text-sm text-muted-foreground">Personalized guidance for health, wealth, and relationships.</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border overflow-hidden">
          <div className="bg-slate-900 text-white p-8 text-center">
            <h2 className="text-2xl font-bold font-heading mb-2">Book a Vastu Consultation</h2>
            <p className="text-slate-300">Fill out the form below and we will reach out to schedule your session.</p>
          </div>
          <div className="p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" {...form.register("name")} placeholder="Your Name" />
                  {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" {...form.register("phone")} placeholder="+91" />
                  {form.formState.errors.phone && <span className="text-red-500 text-xs">{form.formState.errors.phone.message}</span>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...form.register("email")} placeholder="you@example.com" />
                {form.formState.errors.email && <span className="text-red-500 text-xs">{form.formState.errors.email.message}</span>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="propertyType">Property Type</Label>
                <select 
                  id="propertyType" 
                  {...form.register("propertyType")}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select Property Type</option>
                  <option value="Residential - New">Residential (New Construction)</option>
                  <option value="Residential - Existing">Residential (Existing)</option>
                  <option value="Commercial">Commercial / Office</option>
                  <option value="Industrial">Industrial / Factory</option>
                  <option value="Plot">Plot Selection</option>
                </select>
                {form.formState.errors.propertyType && <span className="text-red-500 text-xs">{form.formState.errors.propertyType.message}</span>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="concern">Brief Requirement / Concern</Label>
                <Textarea 
                  id="concern" 
                  {...form.register("concern")} 
                  placeholder="E.g., I am planning to build a new house and need a Vastu compliant floor plan..." 
                  className="min-h-[100px]"
                />
                {form.formState.errors.concern && <span className="text-red-500 text-xs">{form.formState.errors.concern.message}</span>}
              </div>

              <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white h-12 text-lg">
                Request Consultation
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
