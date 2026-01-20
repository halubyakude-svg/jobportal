import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, isAuthenticated, saveUser } from "@/lib/auth";
import { updateUser, User } from "@/lib/api";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { User as UserIcon } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const currentUser = getUser();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState<Partial<User>>({
    username: "",
    email: "",
    phoneNumber: undefined,
    highestdegree: "",
    skills: [],
    experience: "",
    currentcompany: "",
    currentrole: "",
    currentlocation: "",
    noticeperiod: undefined,
    prefferedlocation: "",
    currentctc: undefined,
    expectedctc: undefined,
  });

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    if (currentUser) {
      setFormData({
        username: currentUser.username || "",
        email: currentUser.email || "",
        phoneNumber: currentUser.phoneNumber,
        highestdegree: currentUser.highestdegree || "",
        skills: currentUser.skills || [],
        experience: currentUser.experience || "",
        currentcompany: currentUser.currentcompany || "",
        currentrole: currentUser.currentrole || "",
        currentlocation: currentUser.currentlocation || "",
        noticeperiod: currentUser.noticeperiod,
        prefferedlocation: currentUser.prefferedlocation || "",
        currentctc: currentUser.currentctc,
        expectedctc: currentUser.expectedctc,
      });
    }
  }, []);

  const handleChange = (field: keyof User, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) return;

    setLoading(true);
    try {
      const response = await updateUser(currentUser._id, formData);
      
      if (response.error) {
        toast({ title: "Error", description: response.error, variant: "destructive" });
      } else {
        const updatedUser = { ...currentUser, ...formData };
        saveUser(updatedUser);
        toast({ title: "Success", description: "Profile updated successfully!" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to update profile", variant: "destructive" });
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
                  <UserIcon className="h-8 w-8 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Edit Profile</CardTitle>
                  <CardDescription>Update your professional information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={formData.username}
                      onChange={(e) => handleChange("username", e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      type="number"
                      value={formData.phoneNumber || ""}
                      onChange={(e) => handleChange("phoneNumber", parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="highestdegree">Highest Degree</Label>
                    <Input
                      id="highestdegree"
                      value={formData.highestdegree}
                      onChange={(e) => handleChange("highestdegree", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Skills (comma-separated)</Label>
                  <Input
                    id="skills"
                    value={formData.skills?.join(", ") || ""}
                    onChange={(e) => handleChange("skills", e.target.value.split(",").map(s => s.trim()))}
                    placeholder="React, Node.js, Python"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Experience</Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => handleChange("experience", e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentcompany">Current Company</Label>
                    <Input
                      id="currentcompany"
                      value={formData.currentcompany}
                      onChange={(e) => handleChange("currentcompany", e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="currentrole">Current Role</Label>
                    <Input
                      id="currentrole"
                      value={formData.currentrole}
                      onChange={(e) => handleChange("currentrole", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentlocation">Current Location</Label>
                    <Input
                      id="currentlocation"
                      value={formData.currentlocation}
                      onChange={(e) => handleChange("currentlocation", e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="prefferedlocation">Preferred Location</Label>
                    <Input
                      id="prefferedlocation"
                      value={formData.prefferedlocation}
                      onChange={(e) => handleChange("prefferedlocation", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="noticeperiod">Notice Period (days)</Label>
                    <Input
                      id="noticeperiod"
                      type="number"
                      value={formData.noticeperiod || ""}
                      onChange={(e) => handleChange("noticeperiod", parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="currentctc">Current CTC</Label>
                    <Input
                      id="currentctc"
                      type="number"
                      value={formData.currentctc || ""}
                      onChange={(e) => handleChange("currentctc", parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="expectedctc">Expected CTC</Label>
                    <Input
                      id="expectedctc"
                      type="number"
                      value={formData.expectedctc || ""}
                      onChange={(e) => handleChange("expectedctc", parseInt(e.target.value))}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full gradient-primary" disabled={loading}>
                  {loading ? "Updating..." : "Update Profile"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
