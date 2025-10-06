import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useEffect } from 'react';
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

const DashboardPage = () => {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ['ngoProfile'], queryFn: fetchNgoProfile });

  const mutation = useMutation({
    mutationFn: updateNgoProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ngoProfile'] });
    },
  });

  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [projects, setProjects] = useState<any[]>([]);
  const [profileImage, setProfileImage] = useState('');
  const [volunteerFormLink, setVolunteerFormLink] = useState('');

  useEffect(() => {
    if (data) {
      setName(data.name);
      setAbout(data.about);
      setProjects(data.projects || []);
      setProfileImage(data.profileImage);
      setVolunteerFormLink(data.volunteerFormLink || '');
    }
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ name, about, projects, profileImage, volunteerFormLink });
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
      <form onSubmit={handleSubmit}>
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

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
};

export default DashboardPage;
