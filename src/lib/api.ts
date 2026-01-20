const API_BASE_URL = "http://localhost:5051/api";

export interface User {
  _id: string;
  username: string;
  email: string;
  profilepic?: string;
  phoneNumber?: number;
  resume?: string;
  highestdegree?: string;
  skills?: string[];
  experience?: string;
  currentcompany?: string;
  currentrole?: string;
  currentlocation?: string;
  noticeperiod?: number;
  prefferedlocation?: string;
  currentctc?: number;
  expectedctc?: number;
  isadmin?: boolean;
}

export interface Job {
  _id: string;
  title: string;
  description: string;
  location: string;
  type: "Full Time" | "Part Time" | "Internship";
  minsalaryrange: number;
  maxsalaryrange: number;
  requiredexperience: string;
  requireddegree?: string[];
  company: string;
  shifts: "Day" | "Night" | "Both";
  requiredskills?: string[];
  userid?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface JobApplication {
  _id: string;
  jobid: string;
  userid: string;
  status: "applied" | "selected" | "rejected" | "interview" | "offer" | "hired" | "onhold";
  resume?: string;
  gitlink?: string;
  linkedinlink?: string;
  coverletter?: string;
  portfolio?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// User APIs
export const registerUser = async (username: string, email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  return response.json();
};

export const loginUser = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};

export const getUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/getusers`);
  return response.json();
};

export const updateUser = async (id: string, userData: Partial<User>) => {
  const response = await fetch(`${API_BASE_URL}/updateuser/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return response.json();
};

export const resetPassword = async (id: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/forgotpassword/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  return response.json();
};

export const deleteUser = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/deleteuser/${id}`, {
    method: "DELETE",
  });
  return response.json();
};

// Job APIs
export const postJob = async (adminId: string, jobData: Partial<Job>) => {
  const response = await fetch(`${API_BASE_URL}/jobs/${adminId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return response.json();
};

export const getAllJobs = async () => {
  const response = await fetch(`${API_BASE_URL}/jobs`);
  return response.json();
};

export const getJobById = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
  return response.json();
};

export const updateJob = async (id: string, adminId: string, jobData: Partial<Job>) => {
  const response = await fetch(`${API_BASE_URL}/jobs/${id}/${adminId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return response.json();
};

export const deleteJob = async (id: string, adminId: string) => {
  const response = await fetch(`${API_BASE_URL}/jobs/${id}/${adminId}`, {
    method: "DELETE",
  });
  return response.json();
};

// Application APIs
export const applyForJob = async (
  jobId: string,
  userId: string,
  applicationData: {
    resume?: string;
    gitlink?: string;
    linkedinlink?: string;
    coverletter?: string;
    portfolio?: string;
  }
) => {
  const response = await fetch(`${API_BASE_URL}/apply/${jobId}/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(applicationData),
  });
  return response.json();
};

export const getUserApplications = async (userId: string) => {
  const response = await fetch(`${API_BASE_URL}/applications/${userId}`);
  return response.json();
};

export const getJobApplications = async (jobId: string) => {
  const response = await fetch(`${API_BASE_URL}/applicationsbyjobid/${jobId}`);
  return response.json();
};

export const updateApplicationStatus = async (id: string, status: string) => {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return response.json();
};

export const deleteApplication = async (id: string) => {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: "DELETE",
  });
  return response.json();
};
