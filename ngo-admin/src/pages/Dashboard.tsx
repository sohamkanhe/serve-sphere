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
import { MultiSelect } from '../components/ui/multi-select';

const causes = ["Water & Sanitation", "Education", "Environment", "Healthcare", "Hunger & Poverty", "Elder Care"];
const locations = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Surat",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Pimpri-Chinchwad",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Kalyan-Dombivali",
  "Vasai-Virar",
  "Varanasi",
  "Srinagar",
  "Aurangabad",
  "Dhanbad",
  "Amritsar",
  "Navi Mumbai",
  "Allahabad",
  "Ranchi",
  "Howrah",
  "Coimbatore",
  "Jabalpur",
  "Gwalior",
  "Vijayawada",
  "Jodhpur",
  "Madurai",
  "Raipur",
  "Kota",
  "Guwahati",
  "Chandigarh",
  "Solapur",
  "Hubli-Dharwad",
  "Bareilly",
  "Moradabad",
  "Mysore",
  "Gurgaon",
  "Aligarh",
  "Jalandhar",
  "Tiruchirappalli",
  "Bhubaneswar",
  "Salem",
  "Mira-Bhayandar",
  "Thiruvananthapuram",
  "Bhiwandi",
  "Saharanpur",
  "Gorakhpur",
  "Guntur",
  "Bikaner",
  "Amravati",
  "Noida",
  "Jamshedpur",
  "Bhilai",
  "Cuttack",
  "Firozabad",
  "Kochi",
  "Nellore",
  "Bhavnagar",
  "Dehradun",
  "Durgapur",
  "Asansol",
  "Rourkela",
  "Nanded",
  "Kolhapur",
  "Ajmer",
  "Akola",
  "Gulbarga",
  "Jamnagar",
  "Ujjain",
  "Loni",
  "Siliguri",
  "Jhansi",
  "Ulhasnagar",
  "Jammu",
  "Sangli-Miraj & Kupwad",
  "Mangalore",
  "Erode",
  "Belgaum",
  "Ambattur",
  "Tirunelveli",
  "Malegaon",
  "Gaya",
  "Jalgaon",
  "Udaipur",
  "Maheshtala",
  "Tirupur",
  "Davanagere",
  "Kozhikode",
  "Kurnool",
  "Rajpur Sonarpur",
  "Rajahmundry",
  "Bokaro Steel City",
  "South Dumdum",
  "Bellary",
  "Patiala",
  "Gopalpur",
  "Agartala",
  "Bhagalpur",
  "Muzaffarnagar",
  "Bhatpara",
  "Panihati",
  "Latur",
  "Dhule",
  "Rohtak",
  "Korba",
  "Bhilwara",
  "Brahmapur",
  "Muzaffarpur",
  "Ahmednagar",
  "Mathura",
  "Kollam",
  "Avadi",
  "Kadapa",
  "Kamarhati",
  "Sambalpur",
  "Bilaspur",
  "Shahjahanpur",
  "Satara",
  "Bijapur",
  "Rampur",
  "Shivamogga",
  "Chandrapur",
  "Junagadh",
  "Thrissur",
  "Alwar",
  "Bardhaman",
  "Kulti",
  "Kakinada",
  "Nizamabad",
  "Parbhani",
  "Tumkur",
  "Hisar",
  "Ozhukarai",
  "Bihar Sharif",
  "Panipat",
  "Darbhanga",
  "Bally",
  "Aizawl",
  "Dewas",
  "Ichalkaranji",
  "Tirupati",
  "Karnal",
  "Bathinda",
  "Jalna",
  "Barasat",
  "Kirari Suleman Nagar",
  "Purnia",
  "Satna",
  "Mau",
  "Sonipat",
  "Farrukhabad",
  "Sagar",
  "Rourkela Industrial Township",
  "Durg",
  "Imphal",
  "Ratlam",
  "Hapur",
  "Anantapur",
  "Arrah",
  "Karimnagar",
  "Etawah",
  "Ambernath",
  "North Dumdum",
  "Bharatpur",
  "Begusarai",
  "New Delhi",
  "Gandhidham",
  "Baranagar",
  "Tiruvottiyur",
  "Puducherry",
  "Sikar",
  "Thoothukudi",
  "Rewa",
  "Mirzapur",
  "Raichur",
  "Pali",
  "Ramagundam",
  "Haridwar",
  "Vijayanagaram",
  "Katihar",
  "Nagercoil",
  "Sri Ganganagar",
  "Karawal Nagar",
  "Konark",
  "Mango",
  "Thanjavur",
  "Bulandshahr",
  "Uluberia",
  "Murwara",
  "Sambhal",
  "Singrauli",
  "Nadiad",
  "Secunderabad",
  "Naihati",
  "Yamunanagar",
  "Bidhan Nagar",
  "Pallavaram",
  "Bidar",
  "Munger",
  "Panchkula",
  "Burhanpur",
  "Kharagpur",
  "Dindigul",
  "Gandhinagar",
  "Hospet",
  "Nangloi Jat",
  "English Bazar",
  "Ongole",
  "Eluru",
  "Deoghar",
  "Chapra",
  "Haldia",
  "Khandwa",
  "Puri",
  "Nandyal",
  "Morena",
  "Amroha",
  "Anand",
  "Bhind",
  "Bhalswa Jahangir Pur",
  "Madhyamgram",
  "Bhiwani",
  "Berhampur",
  "Navsari",
  "Proddatur",
  "Adityapur",
  "Adoni",
  "Madanapalle",
  "Chittoor",
  "Hindupur",
  "Srikakulam",
  "Vizianagaram",
  "Guntakal",
  "Dharmavaram",
  "Gudivada",
  "Narasaraopet",
  "Tadpatri",
  "Machilipatnam",
  "Tenali",
  "Chirala",
  "Bhimavaram",
  "Tadepalligudem",
  "Palakollu",
  "Narsapur",
  "Kavali",
  "Markapur",
  "Kadiri",
  "Anakapalle",
  "Anantapuram",
  "Chilakaluripet",
  "Kandukur",
  "Kavali",
  "Palasa Kasibugga",
  "Pithapuram",
  "Rayachoti",
  "Samalkota",
  "Tuni",
  "Venkatagiri",

];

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
  const [cause, setCause] = useState<string[]>([]);
  const [location, setLocation] = useState<string[]>([]);

  useEffect(() => {
    if (data) {
      setName(data.name);
      setAbout(data.about);
      setProjects(data.projects || []);
      setProfileImage(data.profileImage);
      setVolunteerFormLink(data.volunteerFormLink || '');
      setRazorpayApiKey(data.razorpay_api_key || '');
      setRazorpayApiSecret(data.razorpay_api_secret || '');
      setCause(data.cause || []);
      setLocation(data.location || []);
    }
  }, [data]);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    profileMutation.mutate({ name, about, projects, profileImage, volunteerFormLink, cause, location });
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
                  <Label htmlFor="cause">Cause</Label>
                  <MultiSelect
                    options={causes}
                    selected={cause}
                    onChange={setCause}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <MultiSelect
                    options={locations}
                    selected={location}
                    onChange={setLocation}
                    className="w-full"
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
