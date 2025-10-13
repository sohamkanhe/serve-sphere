
import { useState, useEffect } from 'react';
import axios from 'axios';

const NgoDonationHistory = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const { data } = await axios.get('/api/razorpay/ngo-donations', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setDonations(data);
      } catch (error) {
        console.error('Error fetching donations:', error);
      }
      setLoading(false);
    };

    fetchDonations();
  }, []);

  return (
    <div>
      <h1>Donation History</h1>
      {loading ? (
        <p>Loading...</p>
      ) : donations.length === 0 ? (
        <p>No donations yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Payment ID</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation: any) => (
              <tr key={donation._id}>
                <td>{donation.user.name}</td>
                <td>₹{donation.amount}</td>
                <td>{new Date(donation.createdAt).toLocaleDateString()}</td>
                <td>{donation.razorpay_payment_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default NgoDonationHistory;
