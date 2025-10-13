import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload';
import Project from '../components/Project';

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
    <div>
      <h1>NGO Dashboard</h1>
      <Link to="/donations">View Donation History</Link>
      <form onSubmit={handleProfileSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="about">About</label>
          <textarea
            id="about"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="volunteerFormLink">Volunteer Form Link</label>
          <input
            type="text"
            id="volunteerFormLink"
            value={volunteerFormLink}
            onChange={(e) => setVolunteerFormLink(e.target.value)}
          />
        </div>

        <div>
          <h2>Profile Image</h2>
          {profileImage && <img src={profileImage} alt="Profile" width="200" />}
          <ImageUpload onUpload={handleProfileImageUpload} />
        </div>

        <div>
          <h2>Projects</h2>
          {projects.map((project, index) => (
            <Project
              key={index}
              project={project}
              onProjectChange={(updatedProject) => handleProjectChange(index, updatedProject)}
              onRemoveProject={() => handleRemoveProject(index)}
            />
          ))}
          <button type="button" onClick={handleAddProject}>Add Project</button>
        </div>

        <button type="submit" disabled={profileMutation.isPending}>
          {profileMutation.isPending ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      <hr />

      <h2>Razorpay Credentials</h2>
      <form onSubmit={handleRazorpaySubmit}>
        <div>
          <label htmlFor="razorpayApiKey">Razorpay API Key</label>
          <input
            type="text"
            id="razorpayApiKey"
            value={razorpayApiKey}
            onChange={(e) => setRazorpayApiKey(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="razorpayApiSecret">Razorpay API Secret</label>
          <input
            type="text"
            id="razorpayApiSecret"
            value={razorpayApiSecret}
            onChange={(e) => setRazorpayApiSecret(e.target.value)}
          />
        </div>
        <button type="submit" disabled={razorpayMutation.isPending}>
          {razorpayMutation.isPending ? 'Saving...' : 'Save Razorpay Credentials'}
        </button>
      </form>
    </div>
  );
};

export default DashboardPage;
