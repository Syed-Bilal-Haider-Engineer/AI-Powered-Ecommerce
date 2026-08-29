import { AuthResponse, User } from '@/src/@types/auth';
import { authService } from '@/src/services/auth.services';
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const setCurrentUser = (queryClient: QueryClient, data: AuthResponse) => {
  queryClient.setQueryData<User | null>(['current-user'], data.user ?? null);
};

export const useSignup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => setCurrentUser(queryClient, data),
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => setCurrentUser(queryClient, data),
  });
};

export const useCurrentUser = () => {
  return useQuery<User | null>({
    queryKey: ['current-user'],
    queryFn: async () => {
      const response = await authService.currentUser();
      return response.user;
    },
    retry: false,
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.setQueryData(['current-user'], null);
      queryClient.removeQueries({ queryKey: ['orders'] });
    },
  });
};
