import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser, isAuthenticated, isAdmin } from "@/lib/auth";
import { getJobById, getJobApplications, Job, JobApplication, updateApplicationStatus, getUsers, User } from "@/lib/api";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Briefcase, User as UserIcon, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const JobApplications = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = getUser();
  const [job, setJob] = useState<Job | null>(null);
  const [applications, setApplications] = useState<(JobApplication & { user?: User })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated() || !isAdmin()) {
      navigate("/login");
      return;
    }
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchData = async () => {
    if (!id) return;
    
    try {
      const [jobResponse, applicationsResponse, usersResponse] = await Promise.all([
        getJobById(id),
        getJobApplications(id),
        getUsers()
      ]);

      if (jobResponse.job) {
        setJob(jobResponse.job);
      }

      if (applicationsResponse.applications && usersResponse.users) {
        const applicationsWithUsers = applicationsResponse.applications.map((app: JobApplication) => {
          const user = usersResponse.users.find((u: User) => u._id === app.userid);
          return { ...app, user };
        });
        setApplications(applicationsWithUsers);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to fetch data", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    try {
      const response = await updateApplicationStatus(applicationId, newStatus);
      
      if (response.error) {
        toast({ title: "Error", description: response.error, variant: "destructive" });
      } else {
        toast({ title: "Success", description: "Status updated successfully!" });
        fetchData();
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" => {
    switch (status) {
      case "selected":
      case "hired":
      case "offer":
        return "default";
      case "rejected":
        return "destructive";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-muted-foreground">Loading applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            {job?.title || "Job"} - Applications
          </h1>
          <p className="text-xl text-muted-foreground">{applications.length} applications received</p>
        </div>

        {applications.length === 0 ? (
          <Card className="shadow-card">
            <CardContent className="py-12 text-center">
              <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-xl text-muted-foreground">No applications yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {applications.map((application) => (
              <Card key={application._id} className="shadow-card hover:shadow-glow transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="p-3 rounded-lg bg-gradient-primary">
                        <UserIcon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{application.user?.username || "User"}</h3>
                        <div className="space-y-1 mb-3">
                          {application.user?.email && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Mail className="h-4 w-4" />
                              <span>{application.user.email}</span>
                            </div>
                          )}
                          {application.user?.phoneNumber && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Phone className="h-4 w-4" />
                              <span>{application.user.phoneNumber}</span>
                            </div>
                          )}
                          {application.user?.currentlocation && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              <span>{application.user.currentlocation}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-3">
                          {application.resume && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={application.resume} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                Resume
                              </a>
                            </Button>
                          )}
                          {application.gitlink && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={application.gitlink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                GitHub
                              </a>
                            </Button>
                          )}
                          {application.linkedinlink && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={application.linkedinlink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                LinkedIn
                              </a>
                            </Button>
                          )}
                          {application.portfolio && (
                            <Button variant="outline" size="sm" asChild>
                              <a href={application.portfolio} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                Portfolio
                              </a>
                            </Button>
                          )}
                        </div>

                        <div className="flex items-center gap-4">
                          <Badge variant={getStatusVariant(application.status)}>
                            {application.status}
                          </Badge>
                          
                          <div className="flex items-center gap-2">
                            <Label className="text-sm">Update Status:</Label>
                            <Select
                              value={application.status}
                              onValueChange={(value) => handleStatusChange(application._id, value)}
                            >
                              <SelectTrigger className="w-40">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="applied">Applied</SelectItem>
                                <SelectItem value="selected">Selected</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                                <SelectItem value="interview">Interview</SelectItem>
                                <SelectItem value="offer">Offer</SelectItem>
                                <SelectItem value="hired">Hired</SelectItem>
                                <SelectItem value="onhold">On Hold</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">View Details</Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Applicant Details</DialogTitle>
                                <DialogDescription>{application.user?.username}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-muted-foreground">Email</Label>
                                    <p>{application.user?.email}</p>
                                  </div>
                                  <div>
                                    <Label className="text-muted-foreground">Phone</Label>
                                    <p>{application.user?.phoneNumber || "N/A"}</p>
                                  </div>
                                  <div>
                                    <Label className="text-muted-foreground">Current Company</Label>
                                    <p>{application.user?.currentcompany || "N/A"}</p>
                                  </div>
                                  <div>
                                    <Label className="text-muted-foreground">Current Role</Label>
                                    <p>{application.user?.currentrole || "N/A"}</p>
                                  </div>
                                  <div>
                                    <Label className="text-muted-foreground">Experience</Label>
                                    <p>{application.user?.experience || "N/A"}</p>
                                  </div>
                                  <div>
                                    <Label className="text-muted-foreground">Notice Period</Label>
                                    <p>{application.user?.noticeperiod ? `${application.user.noticeperiod} days` : "N/A"}</p>
                                  </div>
                                </div>
                                
                                {application.user?.skills && application.user.skills.length > 0 && (
                                  <div>
                                    <Label className="text-muted-foreground">Skills</Label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                      {application.user.skills.map((skill, i) => (
                                        <Badge key={i} variant="outline">{skill}</Badge>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {application.coverletter && (
                                  <div>
                                    <Label className="text-muted-foreground">Cover Letter</Label>
                                    <p className="text-sm mt-2 whitespace-pre-line">{application.coverletter}</p>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplications;
