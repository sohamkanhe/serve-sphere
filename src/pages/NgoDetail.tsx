import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, MapPin, Heart, Users, Star, Share2, ExternalLink, Mail, Phone, Globe, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useAuth } from "@/contexts/AuthContext";
import DonationModal from "@/components/DonationModal";

const NgoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState("about");
  const [ngo, setNgo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedProjectImages, setSelectedProjectImages] = useState<string[]>([]);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);

  useEffect(() => {
    const fetchNgo = async () => {
      try {
        const { data } = await axios.get(`/api/public/${id}`);
        setNgo(data);
        console.log(data);
      } catch (error) {
        console.error("Error fetching NGO:", error);
      }
      setLoading(false);
    };

    fetchNgo();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Loading...</h1>
        </div>
        <Footer />
      </div>
    );
  }

  if (!ngo) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">NGO Not Found</h1>
          <p className="text-muted-foreground mb-8">The organization you're looking for doesn't exist.</p>
          <Button onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: ngo.name,
        text: ngo.about,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "The link has been copied to your clipboard.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-96 overflow-hidden">
          <img 
            src={ngo.profileImage || '/placeholder.svg'} 
            alt={ngo.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-8">
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => navigate("/")}
                className="mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Directory
              </Button>
              
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{ngo.name}</h1>
                </div>
                
                <div className="flex gap-3">
                  <Button onClick={handleShare} variant="secondary" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button size="sm" className="bg-gradient-hero" onClick={() => setIsDonationModalOpen(true)}>
                    <Heart className="w-4 h-4 mr-2" />
                    Donate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="about">About</TabsTrigger>
                    <TabsTrigger value="projects">Projects</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="about" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>About {ngo.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {ngo.about}
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="projects" className="mt-6">
                    <div className="space-y-6">
                      {ngo.projects && ngo.projects.map((project, index) => (
                        <Card key={index}>
                          <CardContent className="p-6">
                            <h3 className="font-semibold text-foreground">{project.name}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" onClick={() => setSelectedProjectImages(project.images)}>View Images</Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-6xl">
                                <DialogHeader>
                                  <DialogTitle>{project.name} Images</DialogTitle>
                                </DialogHeader>
                                <Carousel>
                                  <CarouselContent>
                                    {selectedProjectImages.map((image, imgIndex) => (
                                      <CarouselItem key={imgIndex}>
                                        <img 
                                          src={image} 
                                          alt={`${project.name} image ${imgIndex + 1}`}
                                          className="w-full h-full object-contain"
                                        />
                                      </CarouselItem>
                                    ))}
                                  </CarouselContent>
                                  <CarouselPrevious />
                                  <CarouselNext />
                                </Carousel>
                              </DialogContent>
                            </Dialog>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Action Card */}
                <Card>
                  <CardContent className="p-6 space-y-3">
                    <Button className="w-full bg-gradient-hero" onClick={() => setIsDonationModalOpen(true)}>
                      <Heart className="w-4 h-4 mr-2" />
                      Donate
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.open(ngo.volunteerFormLink, '_blank')}
                      disabled={!ngo.volunteerFormLink}
                    >
                      <Users className="w-4 h-4 mr-2" />
                      Volunteer
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <DonationModal
        isOpen={isDonationModalOpen}
        setIsOpen={setIsDonationModalOpen}
        ngoId={ngo._id}
        ngoName={ngo.name}
        token={token}
        user={user}
      />

      <Footer />
    </div>
  );
};

export default NgoDetail;
