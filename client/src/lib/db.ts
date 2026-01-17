import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import villaImage from "@assets/generated_images/modern_residential_villa_project.png";
import commercialImage from "@assets/generated_images/commercial_building_project.png";
import heroImage from "@assets/generated_images/hero_background_of_modern_construction_site.png";

// Types
export interface Project {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Layouts";
  description: string;
  location: string;
  imageUrl: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  location: string;
  content: string;
  rating: number;
}

export interface Lead {
  id: string;
  type: "General" | "Project" | "Design" | "Vastu";
  name: string;
  email: string;
  phone: string;
  details: any;
  status: "New" | "Contacted" | "Closed";
  createdAt: string;
}

interface AppState {
  projects: Project[];
  testimonials: Testimonial[];
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "createdAt" | "status">) => void;
  updateLeadStatus: (id: string, status: Lead["status"]) => void;
  addTestimonial: (testimonial: Omit<Testimonial, "id">) => void;
  deleteTestimonial: (id: string) => void;
  addProject: (project: Omit<Project, "id">) => void;
  deleteProject: (id: string) => void;
}

// Initial Data
const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Sunrise Heights",
    category: "Residential",
    description: "A luxury apartment complex with modern amenities and Vastu-compliant design.",
    location: "Bangalore North",
    imageUrl: villaImage,
    features: ["3BHK Units", "Swimming Pool", "Club House", "24/7 Security"]
  },
  {
    id: "2",
    title: "Prarambha Tech Park",
    category: "Commercial",
    description: "State-of-the-art office spaces designed for IT and corporate businesses.",
    location: "Whitefield",
    imageUrl: commercialImage,
    features: ["Glass Facade", "Ample Parking", "High-speed Elevators", "Green Building"]
  },
  {
    id: "3",
    title: "Green Valley Layout",
    category: "Layouts",
    description: "Premium residential plots in a serene environment, fully developed with roads and utilities.",
    location: "Mysore Road",
    imageUrl: heroImage,
    features: ["BMRDA Approved", "Underground Drainage", "Parks", "Wide Roads"]
  }
];

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    location: "Bangalore",
    content: "Prarambha Infrastructures built our dream home exactly how we imagined. Their attention to Vastu and quality is unmatched.",
    rating: 5
  },
  {
    id: "2",
    name: "Anita Desai",
    location: "Mysore",
    content: "Excellent consultation for our commercial project. Professional team and timely delivery.",
    rating: 5
  },
  {
    id: "3",
    name: "Suresh Reddy",
    location: "Bangalore",
    content: "The layout design provided was very efficient and maximized our space usage. Highly recommend!",
    rating: 4
  }
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      projects: INITIAL_PROJECTS,
      testimonials: INITIAL_TESTIMONIALS,
      leads: [],
      addLead: (lead) =>
        set((state) => ({
          leads: [
            {
              ...lead,
              id: nanoid(),
              status: "New",
              createdAt: new Date().toISOString(),
            },
            ...state.leads,
          ],
        })),
      updateLeadStatus: (id, status) =>
        set((state) => ({
          leads: state.leads.map((l) =>
            l.id === id ? { ...l, status } : l
          ),
        })),
      addTestimonial: (t) =>
        set((state) => ({
          testimonials: [{ ...t, id: nanoid() }, ...state.testimonials],
        })),
      deleteTestimonial: (id) =>
        set((state) => ({
          testimonials: state.testimonials.filter((t) => t.id !== id),
        })),
      addProject: (p) =>
        set((state) => ({
          projects: [{ ...p, id: nanoid() }, ...state.projects],
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),
    }),
    {
      name: "prarambha-storage",
    }
  )
);
