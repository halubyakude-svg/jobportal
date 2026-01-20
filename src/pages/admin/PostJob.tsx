import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, isAuthenticated, isAdmin } from "@/lib/auth";
import { postJob } from "@/lib/api";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { Briefcase } from "lucide-react";
import { useEffect } from "react";

const PostJob = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    type: "Full Time" as "Full Time" | "Part Time" | "Internship",
    minsalaryrange: 0,
    maxsalaryrange: 0,
    requiredexperience: "",
    company: "",
    shifts: "Day" as "Day" | "Night" | "Both",
    requiredskills: [] as string[],
  });

  useEffect(() => {
    if (!isAuthenticated() || !isAdmin()) {
      navigate("/login");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    const { title, description, location, minsalaryrange, maxsalaryrange, requiredexperience, company } = formData;
    
    if (!title || !description || !location || !minsalaryrange || !maxsalaryrange || !requiredexperience || !company) {
      toast({ title: "Error", description: "Please fill all required fields", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const response = await postJob(user._id, formData);
      
      if (response.error) {
        toast({ title: "Error", description: response.error, variant: "destructive" });
      } else {
        toast({ title: "Success", description: "Job posted successfully!" });
        navigate("/admin/dashboard");
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to post job", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-glow">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-primary">
                  <Briefcase className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Post a New Job</CardTitle>
                  <CardDescription>Fill in the job details</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Job Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={6}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="type">Job Type *</Label>
                    <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full Time">Full Time</SelectItem>
                        <SelectItem value="Part Time">Part Time</SelectItem>
                        <SelectItem value="Internship">Internship</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="minsalaryrange">Min Salary *</Label>
                    <Input
                      id="minsalaryrange"
                      type="number"
                      value={formData.minsalaryrange || ""}
                      onChange={(e) => setFormData({ ...formData, minsalaryrange: parseInt(e.target.value) })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxsalaryrange">Max Salary *</Label>
                    <Input
                      id="maxsalaryrange"
                      type="number"
                      value={formData.maxsalaryrange || ""}
                      onChange={(e) => setFormData({ ...formData, maxsalaryrange: parseInt(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="requiredexperience">Required Experience *</Label>
                    <Input
                      id="requiredexperience"
                      placeholder="e.g., 2-5 years"
                      value={formData.requiredexperience}
                      onChange={(e) => setFormData({ ...formData, requiredexperience: e.target.value })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="shifts">Shifts *</Label>
                    <Select value={formData.shifts} onValueChange={(value: any) => setFormData({ ...formData, shifts: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Day">Day</SelectItem>
                        <SelectItem value="Night">Night</SelectItem>
                        <SelectItem value="Both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requiredskills">Required Skills (comma-separated)</Label>
                  <Input
                    id="requiredskills"
                    placeholder="React, Node.js, MongoDB"
                    value={formData.requiredskills.join(", ")}
                    onChange={(e) => setFormData({ ...formData, requiredskills: e.target.value.split(",").map(s => s.trim()) })}
                  />
                </div>

                <Button type="submit" className="w-full gradient-primary" disabled={loading}>
                  {loading ? "Posting..." : "Post Job"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
