import { useState } from "react";
import { useStore } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trash2, CheckCircle } from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const { leads, updateLeadStatus, projects, deleteProject, testimonials, deleteTestimonial } = useStore();

  const handleLogin = () => {
    if (password === "admin") { // Simple mock auth
      setIsAuthenticated(true);
    } else {
      alert("Invalid password (try 'admin')");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Card className="w-[350px]">
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input 
              type="password" 
              placeholder="Enter Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button className="w-full" onClick={handleLogin}>Login</Button>
            <p className="text-xs text-center text-muted-foreground">Hint: password is 'admin'</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-heading">Admin Dashboard</h1>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Logout</Button>
        </div>

        <Tabs defaultValue="leads">
          <TabsList className="mb-8">
            <TabsTrigger value="leads">Leads ({leads.length})</TabsTrigger>
            <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials ({testimonials.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="leads">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell className="text-xs text-muted-foreground">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">{lead.name}</div>
                          <div className="text-xs text-muted-foreground">{lead.phone}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{lead.type}</Badge>
                        </TableCell>
                        <TableCell className="max-w-[300px] truncate text-xs">
                          {JSON.stringify(lead.details)}
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            lead.status === "New" ? "bg-blue-500" : 
                            lead.status === "Contacted" ? "bg-yellow-500" : "bg-green-500"
                          }>
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {lead.status === "New" && (
                            <Button size="sm" variant="ghost" onClick={() => updateLeadStatus(lead.id, "Contacted")}>
                              Mark Contacted
                            </Button>
                          )}
                          {lead.status === "Contacted" && (
                            <Button size="sm" variant="ghost" onClick={() => updateLeadStatus(lead.id, "Closed")}>
                              Mark Closed
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                    {leads.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No leads found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <CardTitle>Manage Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {projects.map(project => (
                    <div key={project.id} className="flex items-center justify-between border p-4 rounded-lg bg-white">
                      <div className="flex items-center gap-4">
                        <img src={project.imageUrl} className="h-12 w-12 rounded object-cover" />
                        <div>
                          <p className="font-bold">{project.title}</p>
                          <p className="text-xs text-muted-foreground">{project.category}</p>
                        </div>
                      </div>
                      <Button variant="destructive" size="icon" onClick={() => deleteProject(project.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="testimonials">
            <Card>
              <CardHeader>
                <CardTitle>Manage Testimonials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {testimonials.map(t => (
                    <div key={t.id} className="flex items-center justify-between border p-4 rounded-lg bg-white">
                      <div>
                        <p className="font-bold">{t.name}</p>
                        <p className="text-sm italic text-muted-foreground">"{t.content}"</p>
                      </div>
                      <Button variant="destructive" size="icon" onClick={() => deleteTestimonial(t.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
