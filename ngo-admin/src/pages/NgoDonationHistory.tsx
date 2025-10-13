
import { useState, useEffect } from 'react';
import axios from 'axios';
import DonationChart from '../components/DonationChart';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

const NgoDonationHistory = () => {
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
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Donation History</h1>
        <Button onClick={() => setShowChart(!showChart)}>
          {showChart ? 'Hide Chart' : 'Visualize'}
        </Button>
      </div>

      {showChart && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Donation Visualization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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
          </CardContent>
        </Card>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : donations.length === 0 ? (
        <p>No donations yet.</p>
      ) : (
        <Card>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">User</th>
                  <th className="text-left p-2">Amount</th>
                  <th className="text-left p-2">Date</th>
                  <th className="text-left p-2">Payment ID</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((donation: any) => (
                  <tr key={donation._id} className="border-b">
                    <td className="p-2">{donation.user.name}</td>
                    <td className="p-2">₹{donation.amount}</td>
                    <td className="p-2">{new Date(donation.createdAt).toLocaleDateString()}</td>
                    <td className="p-2">{donation.razorpay_payment_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default NgoDonationHistory;
