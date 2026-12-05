import { createContext, useContext } from 'react';

type AuthModalContextValue = {
  openLogin: () => void;
  openRegister: () => void;
};

// nilai default kosong: aman kalau komponen dipakai di luar PublicLayout
export const AuthModalContext = createContext<AuthModalContextValue>({
  openLogin: () => {},
  openRegister: () => {},
});

export const useAuthModal = () => useContext(AuthModalContext);