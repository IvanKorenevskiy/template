import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  createdAt: string;
  updatedAt: string;
}

interface UserState {
  users: User[];
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setUsers: (users: User[]) => void;
  setCurrentUser: (user: User | null) => void;
  addUser: (user: User) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  removeUser: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    (set, get) => ({
      users: [],
      currentUser: null,
      loading: false,
      error: null,

      setUsers: (users) => set({ users }),
      
      setCurrentUser: (user) => set({ currentUser: user }),
      
      addUser: (user) => set((state) => ({ 
        users: [...state.users, user] 
      })),
      
      updateUser: (id, updatedUser) => set((state) => ({
        users: state.users.map(user => 
          user._id === id ? { ...user, ...updatedUser } : user
        ),
        currentUser: state.currentUser?._id === id 
          ? { ...state.currentUser, ...updatedUser } 
          : state.currentUser
      })),
      
      removeUser: (id) => set((state) => ({
        users: state.users.filter(user => user._id !== id),
        currentUser: state.currentUser?._id === id ? null : state.currentUser
      })),
      
      setLoading: (loading) => set({ loading }),
      
      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'user-store',
    }
  )
) 