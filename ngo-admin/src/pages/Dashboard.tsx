import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useState, useEffect } from 'react';
import ImageUpload from '../components/ImageUpload';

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
  const [projects, setProjects] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [gallery, setGallery] = useState<string[]>([]);

  useEffect(() => {
    if (data) {
      setName(data.name);
      setAbout(data.about);
      setProjects(data.projects);
      setProfileImage(data.profileImage);
      setGallery(data.gallery);
    }
  }, [data]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ name, about, projects, profileImage, gallery });
  };

  const handleProfileImageUpload = (filePath: string) => {
    setProfileImage(filePath);
  };

  const handleGalleryImageUpload = (filePath: string) => {
    setGallery([...gallery, filePath]);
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
          <label htmlFor="projects">Projects</label>
          <textarea
            id="projects"
            value={projects}
            onChange={(e) => setProjects(e.target.value)}
          />
        </div>

        <div>
          <h2>Profile Image</h2>
          {profileImage && <img src={profileImage} alt="Profile" width="200" />}
          <ImageUpload onUpload={handleProfileImageUpload} />
        </div>

        <div>
          <h2>Gallery</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {gallery && gallery.map((image, index) => (
              <img key={index} src={image} alt={`Gallery image ${index + 1}`} width="150" style={{ margin: '5px' }} />
            ))}
          </div>
          <ImageUpload onUpload={handleGalleryImageUpload} />
        </div>

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
};

export default DashboardPage;
