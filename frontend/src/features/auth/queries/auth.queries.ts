import { authService } from "@/src/services/auth.services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useSignup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.signup,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["current-user"] }),
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      console.log("Login successful, invalidating current-user query...");
     return queryClient.invalidateQueries({ queryKey: ["current-user"] })
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: authService.currentUser,
    select: (data) => data.user,
    retry: false,
    staleTime: 1000 * 60 * 5,    
    gcTime: 1000 * 60 * 10,        
    refetchOnWindowFocus: false, 
    refetchOnMount: false,     
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => queryClient.setQueryData(["current-user"], null),
  });
};