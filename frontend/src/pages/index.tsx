import { useEffect } from 'react';
import { useRouter } from 'next/router';

const HomePage = () => {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('token'); // Check for authentication token
    if (isAuthenticated) {
      router.push('/articles'); // Redirect to articles if authenticated
    } else {
      router.push('/login'); // Redirect to login if not authenticated
    }
  }, [router]);

  return (
    <div>
      <h1>Welcome to the Knowledge Hub</h1>
      <p>Loading...</p>
    </div>
  );
};

export default HomePage;