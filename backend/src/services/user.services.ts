
export const createUserService = async (email: string, password: string) => {
  return {
    id: 1,
    email,
  };
}

export const getUserService = async (email: string) => {
  return {
    name: 'Bilal',
  };
};

export const authenticateUser = async (email: string, password: string) => {
  return {
    status: 'success',
  };
};
