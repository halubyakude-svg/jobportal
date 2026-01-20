import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobById, Job, applyForJob } from "@/lib/api";
import { getUser, isAuthenticated } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Briefcase, MapPin, DollarSign, Clock, Calendar, Users } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  
  const [applicationData, setApplicationData] = useState({
    resume: "",
    gitlink: "",
    linkedinlink: "",
    coverletter: "",
    portfolio: "",
  });

  useEffect(() => {
    if (id) {
      fetchJob();
    }
  }, [id]);

  const fetchJob = async () => {
    if (!id) return;
    
    try {
      const response = await getJobById(id);
      if (response.job) {
        setJob(response.job);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to fetch job details", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated()) {
      toast({ title: "Error", description: "Please login to apply", variant: "destructive" });
      navigate("/login");
      return;
    }

    if (!user || !job) return;

    setApplying(true);
    try {
      const response = await applyForJob(job._id, user._id, applicationData);
      
      if (response.error) {
        toast({ title: "Error", description: response.error, variant: "destructive" });
      } else {
        toast({ title: "Success", description: "Application submitted successfully!" });
        setShowDialog(false);
        navigate("/dashboard");
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to submit application", variant: "destructive" });
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-muted-foreground">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-xl text-muted-foreground">Job not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-glow">
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-primary">
                    <Briefcase className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl mb-2">{job.title}</CardTitle>
                    <CardDescription className="text-lg font-semibold">{job.company}</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="text-base px-4 py-2">{job.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold">{job.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Salary Range</p>
                    <p className="font-semibold">${job.minsalaryrange.toLocaleString()} - ${job.maxsalaryrange.toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Shift</p>
                    <p className="font-semibold">{job.shifts}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-semibold">{job.requiredexperience}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Job Type</p>
                    <p className="font-semibold">{job.type}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3">Job Description</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>

              {job.requiredskills && job.requiredskills.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-3">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.requiredskills.map((skill, i) => (
                      <Badge key={i} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <Dialog open={showDialog} onOpenChange={setShowDialog}>
                <DialogTrigger asChild>
                  <Button className="w-full gradient-primary text-lg py-6 shadow-glow hover:scale-105 transition-transform">
                    Apply Now
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Apply for {job.title}</DialogTitle>
                    <DialogDescription>Fill in your application details</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="resume">Resume Link</Label>
                      <Input
                        id="resume"
                        placeholder="https://..."
                        value={applicationData.resume}
                        onChange={(e) => setApplicationData({ ...applicationData, resume: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="gitlink">GitHub Link</Label>
                      <Input
                        id="gitlink"
                        placeholder="https://github.com/..."
                        value={applicationData.gitlink}
                        onChange={(e) => setApplicationData({ ...applicationData, gitlink: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="linkedinlink">LinkedIn Link</Label>
                      <Input
                        id="linkedinlink"
                        placeholder="https://linkedin.com/in/..."
                        value={applicationData.linkedinlink}
                        onChange={(e) => setApplicationData({ ...applicationData, linkedinlink: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="portfolio">Portfolio Link</Label>
                      <Input
                        id="portfolio"
                        placeholder="https://..."
                        value={applicationData.portfolio}
                        onChange={(e) => setApplicationData({ ...applicationData, portfolio: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="coverletter">Cover Letter</Label>
                      <Textarea
                        id="coverletter"
                        rows={6}
                        placeholder="Why are you a good fit for this role?"
                        value={applicationData.coverletter}
                        onChange={(e) => setApplicationData({ ...applicationData, coverletter: e.target.value })}
                      />
                    </div>

                    <Button onClick={handleApply} className="w-full gradient-primary" disabled={applying}>
                      {applying ? "Submitting..." : "Submit Application"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
