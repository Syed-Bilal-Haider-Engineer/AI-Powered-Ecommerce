import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { getApiBaseUrl } from '../shared/lib/api/client';

const checkApiHealth = async () => {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured');
  }

  const healthUrl = `${baseUrl.replace(/\/api$/, '')}/health`;
  const response = await axios.get<{ status: string }>(healthUrl, { timeout: 8000 });
  return response.data;
};

export function useApiHealth() {
  return useQuery({
    queryKey: ['api-health'],
    queryFn: checkApiHealth,
    retry: 1,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
}
