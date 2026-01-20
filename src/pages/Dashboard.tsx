import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, isAuthenticated } from "@/lib/auth";
import { getUserApplications, JobApplication, getJobById, Job } from "@/lib/api";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, Clock, CheckCircle, XCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [applications, setApplications] = useState<(JobApplication & { job?: Job })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
      return;
    }
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    if (!user) return;
    
    try {
      const response = await getUserApplications(user._id);
      if (response.applications) {
        // Fetch job details for each application
        const applicationsWithJobs = await Promise.all(
          response.applications.map(async (app: JobApplication) => {
            try {
              const jobResponse = await getJobById(app.jobid);
              return { ...app, job: jobResponse.job };
            } catch {
              return app;
            }
          })
        );
        setApplications(applicationsWithJobs);
      }
    } catch (error) {
      toast({ title: "Error", description: "Failed to fetch applications", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "selected":
      case "hired":
      case "offer":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "rejected":
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />;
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

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
            Welcome back, {user?.username}!
          </h1>
          <p className="text-xl text-muted-foreground">Track your job applications</p>
        </div>

        <div className="grid gap-6 mb-8">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Your Applications
              </CardTitle>
              <CardDescription>
                You have {applications.length} application{applications.length !== 1 ? "s" : ""}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="mt-4 text-muted-foreground">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <Card className="shadow-card">
            <CardContent className="py-12 text-center">
              <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-xl text-muted-foreground mb-4">No applications yet</p>
              <Button asChild className="gradient-primary">
                <Link to="/jobs">Browse Jobs</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {applications.map((application) => (
              <Card key={application._id} className="shadow-card hover:shadow-glow transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-gradient-primary">
                          <Briefcase className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold mb-1">
                            {application.job?.title || "Job Title"}
                          </h3>
                          <p className="text-muted-foreground mb-3">
                            {application.job?.company || "Company"}
                          </p>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(application.status)}
                            <Badge variant={getStatusVariant(application.status)}>
                              {application.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Applied on {new Date(application.createdAt || "").toLocaleDateString()}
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

export default Dashboard;
