import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const login = async (credentials: any) => {
  const { data } = await axios.post('/api/ngo/login', credentials);
  return data;
};

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const mutation = useMutation({ 
    mutationFn: login,
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      // Redirect to dashboard
      window.location.href = '/dashboard';
    },
   });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ username, password });
  };

  return (
    <div>
      <h1>NGO Admin Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Logging in...' : 'Login'}
        </button>
        {mutation.isError && (
          <p>{(mutation.error as any).response.data.message}</p>
        )}
      </form>
    </div>
  );
};

export default LoginPage;
