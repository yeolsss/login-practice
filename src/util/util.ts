export const createBasicTokenBase64 = (email: string, password: string) => {
  return btoa(`${email}:${password}`);
};
