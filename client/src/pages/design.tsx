import { useState } from "react";
import { useStore } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, ChevronRight, ChevronLeft, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DesignPage() {
  const { addLead } = useStore();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    plotSize: "",
    location: "",
    floors: "1",
    rooms: "2BHK",
    budget: "",
    style: "Modern",
    timeline: "Immediate",
    name: "",
    email: "",
    phone: ""
  });

  const updateData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = () => {
    addLead({
      type: "Design",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      details: {
        plotSize: formData.plotSize,
        location: formData.location,
        floors: formData.floors,
        rooms: formData.rooms,
        budget: formData.budget,
        style: formData.style,
        timeline: formData.timeline
      }
    });

    toast({
      title: "Design Request Submitted",
      description: "Our architects will analyze your requirements and contact you.",
    });
    setStep(5); // Success state
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto mb-8 text-center">
          <h1 className="text-3xl font-bold font-heading mb-2">Design Your Dream Home</h1>
          <p className="text-muted-foreground">Tell us about your vision, and let us bring it to life.</p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs font-bold text-slate-500">
            <span className={step >= 1 ? "text-secondary" : ""}>Plot Details</span>
            <span className={step >= 2 ? "text-secondary" : ""}>Requirements</span>
            <span className={step >= 3 ? "text-secondary" : ""}>Preferences</span>
            <span className={step >= 4 ? "text-secondary" : ""}>Contact</span>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Plot Details</CardTitle>
                    <CardDescription>Where and how big is your plot?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Plot Size (e.g., 30x40, 1200 sqft)</Label>
                      <Input 
                        value={formData.plotSize} 
                        onChange={(e) => updateData("plotSize", e.target.value)} 
                        placeholder="30x40"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Location / City</Label>
                      <Input 
                        value={formData.location} 
                        onChange={(e) => updateData("location", e.target.value)} 
                        placeholder="Bangalore"
                      />
                    </div>
                    <div className="flex justify-end pt-4">
                      <Button onClick={nextStep} disabled={!formData.plotSize || !formData.location}>
                        Next <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Requirements</CardTitle>
                    <CardDescription>What structure do you want to build?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Number of Floors</Label>
                      <Select value={formData.floors} onValueChange={(val) => updateData("floors", val)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select floors" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="G Only">Ground Floor Only</SelectItem>
                          <SelectItem value="G+1">G + 1</SelectItem>
                          <SelectItem value="G+2">G + 2</SelectItem>
                          <SelectItem value="G+3 or more">G + 3 or more</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Configuration</Label>
                      <Select value={formData.rooms} onValueChange={(val) => updateData("rooms", val)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select configuration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1BHK">1 BHK</SelectItem>
                          <SelectItem value="2BHK">2 BHK</SelectItem>
                          <SelectItem value="3BHK">3 BHK</SelectItem>
                          <SelectItem value="Duplex">Duplex</SelectItem>
                          <SelectItem value="Villa">Luxury Villa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={prevStep}>
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                      </Button>
                      <Button onClick={nextStep}>
                        Next <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Preferences</CardTitle>
                    <CardDescription>Help us understand your style and budget.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Budget Estimate</Label>
                      <Input 
                        value={formData.budget} 
                        onChange={(e) => updateData("budget", e.target.value)} 
                        placeholder="e.g. 50 Lakhs"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Style</Label>
                      <RadioGroup value={formData.style} onValueChange={(val) => updateData("style", val)} className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Modern" id="r1" />
                          <Label htmlFor="r1">Modern & Minimalist</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Traditional" id="r2" />
                          <Label htmlFor="r2">Traditional / Ethnic</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Contemporary" id="r3" />
                          <Label htmlFor="r3">Contemporary</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={prevStep}>
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                      </Button>
                      <Button onClick={nextStep} disabled={!formData.budget}>
                        Next <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Details</CardTitle>
                    <CardDescription>So we can send you the initial design concept.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input 
                        value={formData.name} 
                        onChange={(e) => updateData("name", e.target.value)} 
                        placeholder="Your Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input 
                        value={formData.email} 
                        onChange={(e) => updateData("email", e.target.value)} 
                        type="email"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input 
                        value={formData.phone} 
                        onChange={(e) => updateData("phone", e.target.value)} 
                        placeholder="+91"
                      />
                    </div>
                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={prevStep}>
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                      </Button>
                      <Button onClick={handleSubmit} className="bg-secondary text-white" disabled={!formData.name || !formData.email || !formData.phone}>
                        Submit Request
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="mx-auto h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-bold font-heading mb-4">Request Received!</h2>
                <p className="text-muted-foreground mb-8">
                  Thank you for sharing your vision. Our team will review your requirements and get back to you with a personalized design proposal within 24 hours.
                </p>
                <Button onClick={() => setStep(1)} variant="outline">Start Another Request</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
