import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const NgoCard = ({ ngo }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/ngo/${ngo._id}`);
  };

  const handleButtonClick = (e: React.MouseEvent, action: string) => {
    e.stopPropagation();
    if (action === 'learn-more') {
      navigate(`/ngo/${ngo._id}`);
    }
    // Handle other button actions here
  };
  return (
    <Card 
      onClick={handleCardClick}
      className={`group cursor-pointer transition-all duration-300 hover:shadow-medium hover:-translate-y-1 bg-gradient-card border-border/50`}
    >
      <div className="relative overflow-hidden rounded-t-lg">
        <img 
          src={ngo.profileImage || '/placeholder.svg'} 
          alt={`${ngo.name} work`}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
            {ngo.name}
          </h3>
        </div>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
          {ngo.about}
        </p>
        
      </CardContent>
      
      <CardFooter className="p-5 pt-0 flex gap-3">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1 hover:bg-primary-soft hover:text-primary border-border/50"
          onClick={(e) => handleButtonClick(e, 'learn-more')}
        >
          Learn More
        </Button>
        <Button 
          size="sm" 
          className="flex-1 bg-gradient-hero border-0 hover:shadow-medium transition-all duration-300"
          onClick={(e) => handleButtonClick(e, 'support')}
        >
          Support Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default NgoCard;