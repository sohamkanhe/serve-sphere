
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const DonationModal = ({ isOpen, setIsOpen, ngoId, ngoName, token, user }) => {
  const { toast } = useToast();
  const [amount, setAmount] = useState(100);

  useEffect(() => {
    console.log('Token in DonationModal:', token);
  }, [token]);

  const handleDonate = async () => {
    if (!user) {
      toast({
        title: 'Please login to donate',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { data: order } = await axios.post(
        '/api/razorpay/order',
        { amount, ngoId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: ngoName,
        description: `Donation to ${ngoName}`,
        order_id: order.id,
        handler: async function (response: any) {
          await axios.post(
            '/api/razorpay/verify',
            {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              amount,
              ngoId,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          toast({
            title: 'Donation successful!',
          });
          setIsOpen(false);
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Error creating order:', error);
      toast({
        title: 'Something went wrong',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Donate to {ngoName}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Enter amount"
          />
          <Button onClick={handleDonate} className="w-full">
            Donate
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DonationModal;
