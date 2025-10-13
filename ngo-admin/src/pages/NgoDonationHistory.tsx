
import { useState, useEffect } from 'react';
import axios from 'axios';
import DonationChart from '../components/DonationChart';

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
    console.log('Processing data...');
    console.log('Filter type:', filterType);
    console.log('Selected year:', selectedYear);
    console.log('Selected month:', selectedMonth);
    console.log('Selected week:', selectedWeek);

    let data = [];
    const filteredDonations = donations.filter(d => new Date(d.createdAt).getFullYear() === selectedYear);
    console.log('Filtered donations by year:', filteredDonations);

    if (filterType === 'year') {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      data = months.map(month => ({ name: month, amount: 0 }));
      filteredDonations.forEach((donation: any) => {
        const monthIndex = new Date(donation.createdAt).getMonth();
        data[monthIndex].amount += donation.amount;
      });
    } else if (filterType === 'month') {
      const monthDonations = filteredDonations.filter(d => new Date(d.createdAt).getMonth() === selectedMonth);
      console.log('Filtered donations by month:', monthDonations);
      data = Array.from({ length: 5 }, (_, i) => ({ name: `Week ${i + 1}`, amount: 0 }));
      monthDonations.forEach((donation: any) => {
        const weekOfMonth = Math.ceil(new Date(donation.createdAt).getDate() / 7);
        if(weekOfMonth <= 5) data[weekOfMonth - 1].amount += donation.amount;
      });
    } else if (filterType === 'week') {
      const weekDonations = filteredDonations.filter(d => new Date(d.createdAt).getMonth() === selectedMonth && Math.ceil(new Date(d.createdAt).getDate() / 7) === selectedWeek);
      console.log('Filtered donations by week:', weekDonations);
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      data = days.map(day => ({ name: day, amount: 0 }));
      weekDonations.forEach((donation: any) => {
        const dayIndex = new Date(donation.createdAt).getDay();
        data[dayIndex].amount += donation.amount;
      });
    }
    console.log('Processed data:', data);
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
    <div>
      <h1>Donation History</h1>
      <button onClick={() => setShowChart(!showChart)}>
        {showChart ? 'Hide' : 'Visualize'}
      </button>

      {showChart && (
        <div>
          <select onChange={(e) => setFilterType(e.target.value)} value={filterType}>
            <option value="year">Year</option>
            <option value="month">Month</option>
            <option value="week">Week</option>
          </select>

          <select onChange={(e) => setSelectedYear(Number(e.target.value))} value={selectedYear}>
            {years.map(year => <option key={year} value={year}>{year}</option>)}
          </select>

          {(filterType === 'month' || filterType === 'week') && (
            <select onChange={(e) => setSelectedMonth(Number(e.target.value))} value={selectedMonth}>
              {months.map((month, index) => <option key={month} value={index}>{month}</option>)}
            </select>
          )}

          {filterType === 'week' && (
            <select onChange={(e) => setSelectedWeek(Number(e.target.value))} value={selectedWeek}>
              {[1, 2, 3, 4, 5].map(week => <option key={week} value={week}>{`Week ${week}`}</option>)}
            </select>
          )}

          <DonationChart data={chartData} />
        </div>
      )}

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
