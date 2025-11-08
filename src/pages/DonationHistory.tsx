
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import DonationChart from '@/components/DonationChart';

const DonationHistory = () => {
  const { token } = useContext(AuthContext);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showChart, setShowChart] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [filterType, setFilterType] = useState('year');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedWeek, setSelectedWeek] = useState(1);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const { data } = await axios.get('/api/razorpay/donations', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setDonations(data);
      } catch (error) {
        console.error('Error fetching donations:', error);
      }
      setLoading(false);
    };

    if (token) {
      fetchDonations();
    }
  }, [token]);

  const processData = () => {
    let data = [];
    const filteredDonations = donations.filter(d => new Date(d.createdAt).getFullYear() === selectedYear);

    if (filterType === 'year') {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      data = months.map(month => ({ name: month, amount: 0 }));
      filteredDonations.forEach((donation: any) => {
        const monthIndex = new Date(donation.createdAt).getMonth();
        data[monthIndex].amount += donation.amount;
      });
    } else if (filterType === 'month') {
      const monthDonations = filteredDonations.filter(d => new Date(d.createdAt).getMonth() === selectedMonth);
      data = Array.from({ length: 5 }, (_, i) => ({ name: `Week ${i + 1}`, amount: 0 }));
      monthDonations.forEach((donation: any) => {
        const weekOfMonth = Math.ceil(new Date(donation.createdAt).getDate() / 7);
        if(weekOfMonth <= 5) data[weekOfMonth - 1].amount += donation.amount;
      });
    } else if (filterType === 'week') {
      const weekDonations = filteredDonations.filter(d => new Date(d.createdAt).getMonth() === selectedMonth && Math.ceil(new Date(d.createdAt).getDate() / 7) === selectedWeek);
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      data = days.map(day => ({ name: day, amount: 0 }));
      weekDonations.forEach((donation: any) => {
        const dayIndex = new Date(donation.createdAt).getDay();
        data[dayIndex].amount += donation.amount;
      });
    }
    setChartData(data);
  };

  useEffect(() => {
    if (donations.length > 0) {
      processData();
    }
  }, [donations, filterType, selectedYear, selectedMonth, selectedWeek]);

  const years = Array.from(new Set(donations.map(d => new Date(d.createdAt).getFullYear())));
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-foreground">Donation History</h1>
          <Button onClick={() => setShowChart(!showChart)}>
            {showChart ? 'Hide' : 'Visualize'}
          </Button>
        </div>

        {showChart && (
          <div className="mb-4 space-y-4">
            <div className="flex gap-4">
              <Select onValueChange={setFilterType} defaultValue={filterType}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="year">Year</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSelectedYear(Number(value))} defaultValue={String(selectedYear)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => <SelectItem key={year} value={String(year)}>{year}</SelectItem>)}
                </SelectContent>
              </Select>

              {(filterType === 'month' || filterType === 'week') && (
                <Select onValueChange={(value) => setSelectedMonth(Number(value))} defaultValue={String(selectedMonth)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Month" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month, index) => <SelectItem key={month} value={String(index)}>{month}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}

              {filterType === 'week' && (
                <Select onValueChange={(value) => setSelectedWeek(Number(value))} defaultValue={String(selectedWeek)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Week" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(week => <SelectItem key={week} value={String(week)}>{`Week ${week}`}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}
            </div>
            <DonationChart data={chartData} />
          </div>
        )}

        {loading ? (
          <p>Loading...</p>
        ) : donations.length === 0 ? (
          <p>No donations yet.</p>
        ) : (
          <div className="space-y-4">
            {donations.map((donation: any) => (
              <Card key={donation._id}>
                <CardContent className="p-6">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">{donation.ngo.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{donation.amount}</p>
                      <p className="text-sm text-muted-foreground">
                        Payment ID: {donation.razorpay_payment_id}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DonationHistory;
