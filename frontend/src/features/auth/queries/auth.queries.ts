import { authService } from "@/src/services/auth.services";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
export const useSignup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.signup,

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.login,

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["current-user"] });
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current-user"],

    queryFn: async () => {
      const res = await authService.currentUser(); 
      console.log("response ==>",res)
      return res;
    },

    select: (data) => data.user,

    retry: false,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,

    onSuccess: () => {
      queryClient.setQueryData(["current-user"], null);
    },
  });
};