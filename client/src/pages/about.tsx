import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Leaf, Users, Building, ShieldCheck } from "lucide-react";
import heroImage from "@assets/generated_images/hero_background_of_modern_construction_site.png";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-heading mb-4"
          >
            About Prarambha
          </motion.h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Building trust through transparency, quality, and commitment.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Objectives */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-secondary font-bold tracking-wider uppercase text-sm">Our Mission</span>
            <h2 className="text-3xl font-bold font-heading text-slate-900">Company Objectives</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Prarambha Infrastructures, our primary objective is to deliver high-quality construction and design solutions that stand the test of time. We aim to:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span className="text-slate-700">Provide Vastu-compliant living and working spaces.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span className="text-slate-700">Adhere to strict timelines and budget constraints without compromising quality.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <span className="text-slate-700">Innovate in layout designing to maximize utility and aesthetics.</span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-primary/5 border-none">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <Award className="h-10 w-10 text-primary" />
                <h3 className="font-bold">Quality First</h3>
              </CardContent>
            </Card>
            <Card className="bg-secondary/5 border-none">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <Users className="h-10 w-10 text-secondary" />
                <h3 className="font-bold">Client Focus</h3>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 border-none">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <Building className="h-10 w-10 text-slate-700" />
                <h3 className="font-bold">Innovation</h3>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-none">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <ShieldCheck className="h-10 w-10 text-green-600" />
                <h3 className="font-bold">Integrity</h3>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Socio & Environmental Contribution */}
        <section className="bg-slate-50 -mx-4 px-4 py-16">
          <div className="container mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-bold font-heading mb-4">Our Commitment to Society & Nature</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="overflow-hidden border-none shadow-md">
                <div className="h-2 bg-blue-500" />
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Users className="h-8 w-8 text-blue-500" />
                    <h3 className="text-xl font-bold">Social Contribution</h3>
                  </div>
                  <p className="text-muted-foreground">
                    We believe in giving back to the community. We actively employ local labor, providing skill development training and fair wages. We also support local educational initiatives for the children of construction workers.
                  </p>
                </CardContent>
              </Card>
              <Card className="overflow-hidden border-none shadow-md">
                <div className="h-2 bg-green-500" />
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Leaf className="h-8 w-8 text-green-500" />
                    <h3 className="text-xl font-bold">Environmental Responsibility</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Prarambha is committed to sustainable construction. We use eco-friendly materials wherever possible, implement rainwater harvesting in our layouts, and ensure minimal waste generation during construction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* MSME & Certifications */}
        <section className="text-center">
          <h2 className="text-3xl font-bold font-heading mb-12">Certifications & Recognitions</h2>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-80 grayscale hover:grayscale-0 transition-all">
             {/* Placeholders for logos */}
             <div className="border p-8 rounded-xl bg-white shadow-sm flex flex-col items-center gap-2">
                <ShieldCheck className="h-12 w-12 text-primary" />
                <span className="font-bold text-slate-900">MSME Registered</span>
                <span className="text-xs text-slate-500">Govt. of India</span>
             </div>
             <div className="border p-8 rounded-xl bg-white shadow-sm flex flex-col items-center gap-2">
                <Award className="h-12 w-12 text-secondary" />
                <span className="font-bold text-slate-900">ISO 9001:2015</span>
                <span className="text-xs text-slate-500">Quality Certified</span>
             </div>
             <div className="border p-8 rounded-xl bg-white shadow-sm flex flex-col items-center gap-2">
                <Building className="h-12 w-12 text-slate-700" />
                <span className="font-bold text-slate-900">CREDAI Member</span>
                <span className="text-xs text-slate-500">Affiliated</span>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}
