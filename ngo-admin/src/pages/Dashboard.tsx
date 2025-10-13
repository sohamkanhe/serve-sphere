import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload';
import Project from '../components/Project';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

const fetchNgoProfile = async () => {
  const { data } = await axios.get('/api/ngo/profile', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });
  return data;
};

const updateNgoProfile = async (profileData: any) => {
  const { data } = await axios.put('/api/ngo/profile', profileData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });
  return data;
};

const updateNgoRazorpayCredentials = async (credentials: any) => {
  const { data } = await axios.put('/api/ngo/razorpay', credentials, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });
  return data;
};

const DashboardPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ['ngoProfile'], queryFn: fetchNgoProfile });

  const profileMutation = useMutation({
    mutationFn: updateNgoProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ngoProfile'] });
    },
  });

  const razorpayMutation = useMutation({
    mutationFn: updateNgoRazorpayCredentials,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ngoProfile'] });
    },
  });

  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [projects, setProjects] = useState<any[]>([]);
  const [profileImage, setProfileImage] = useState('');
  const [volunteerFormLink, setVolunteerFormLink] = useState('');
  const [razorpayApiKey, setRazorpayApiKey] = useState('');
  const [razorpayApiSecret, setRazorpayApiSecret] = useState('');

  useEffect(() => {
    if (data) {
      setName(data.name);
      setAbout(data.about);
      setProjects(data.projects || []);
      setProfileImage(data.profileImage);
      setVolunteerFormLink(data.volunteerFormLink || '');
      setRazorpayApiKey(data.razorpay_api_key || '');
      setRazorpayApiSecret(data.razorpay_api_secret || '');
    }
  }, [data]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    profileMutation.mutate({ name, about, projects, profileImage, volunteerFormLink });
  };

  const handleRazorpaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    razorpayMutation.mutate({ razorpay_api_key: razorpayApiKey, razorpay_api_secret: razorpayApiSecret });
  };

  const handleProfileImageUpload = (filePath: string) => {
    setProfileImage(filePath);
  };

  const handleAddProject = () => {
    setProjects([...projects, { name: '', description: '', images: [] }]);
  };

  const handleProjectChange = (index: number, project: any) => {
    const newProjects = [...projects];
    newProjects[index] = project;
    setProjects(newProjects);
  };

  const handleRemoveProject = (index: number) => {
    const newProjects = [...projects];
    newProjects.splice(index, 1);
    setProjects(newProjects);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error fetching profile</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">NGO Dashboard</h1>
        <Link to="/donations">
          <Button>View Donation History</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="about">About</Label>
                  <textarea
                    id="about"
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>

                <div>
                  <Label htmlFor="volunteerFormLink">Volunteer Form Link</Label>
                  <Input
                    type="text"
                    id="volunteerFormLink"
                    value={volunteerFormLink}
                    onChange={(e) => setVolunteerFormLink(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Profile Image</Label>
                  {profileImage && <img src={profileImage} alt="Profile" width="200" className="my-2"/>}
                  <ImageUpload onUpload={handleProfileImageUpload} />
                </div>

                <Button type="submit" disabled={profileMutation.isPending}>
                  {profileMutation.isPending ? 'Saving...' : 'Save Profile'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Razorpay Credentials</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRazorpaySubmit} className="space-y-4">
                <div>
                  <Label htmlFor="razorpayApiKey">Razorpay API Key</Label>
                  <Input
                    type="text"
                    id="razorpayApiKey"
                    value={razorpayApiKey}
                    onChange={(e) => setRazorpayApiKey(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="razorpayApiSecret">Razorpay API Secret</Label>
                  <Input
                    type="text"
                    id="razorpayApiSecret"
                    value={razorpayApiSecret}
                    onChange={(e) => setRazorpayApiSecret(e.target.value)}
                  />
                </div>
                <Button type="submit" disabled={razorpayMutation.isPending}>
                  {razorpayMutation.isPending ? 'Saving...' : 'Save Razorpay Credentials'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit md:col-span-1">
          <CardHeader>
            <CardTitle>Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <Project
                  key={index}
                  project={project}
                  onProjectChange={(updatedProject) => handleProjectChange(index, updatedProject)}
                  onRemoveProject={() => handleRemoveProject(index)}
                />
              ))}
              <Button type="button" onClick={handleAddProject}>Add Project</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
