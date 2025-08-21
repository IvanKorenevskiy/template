import { useCallback } from 'react';
import { useUserStore } from '@/store/userStore';
import { userApi, CreateUserRequest, UpdateUserRequest } from '@/lib/api';

export const useUsers = () => {
  const {
    users,
    currentUser,
    loading,
    error,
    setUsers,
    setCurrentUser,
    addUser,
    updateUser: updateUserInStore,
    removeUser,
    setLoading,
    setError,
    clearError,
  } = useUserStore();

  // Загрузить всех пользователей
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      clearError();
      const fetchedUsers = await userApi.getUsers();
      setUsers(fetchedUsers);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }, [setUsers, setLoading, setError, clearError]);

  // Загрузить пользователя по ID
  const fetchUser = useCallback(async (id: string) => {
    try {
      setLoading(true);
      clearError();
      const user = await userApi.getUser(id);
      setCurrentUser(user);
      return user;
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to fetch user');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [setCurrentUser, setLoading, setError, clearError]);

  // Создать нового пользователя
  const createUser = useCallback(async (userData: CreateUserRequest) => {
    try {
      setLoading(true);
      clearError();
      const newUser = await userApi.createUser(userData);
      addUser(newUser);
      return newUser;
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to create user');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [addUser, setLoading, setError, clearError]);

  // Обновить пользователя
  const updateUser = useCallback(async (id: string, userData: UpdateUserRequest) => {
    try {
      setLoading(true);
      clearError();
      const updatedUser = await userApi.updateUser(id, userData);
      updateUserInStore(id, updatedUser);
      return updatedUser;
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to update user');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [updateUserInStore, setLoading, setError, clearError]);

  // Удалить пользователя
  const deleteUser = useCallback(async (id: string) => {
    try {
      setLoading(true);
      clearError();
      await userApi.deleteUser(id);
      removeUser(id);
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to delete user');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [removeUser, setLoading, setError, clearError]);

  return {
    // State
    users,
    currentUser,
    loading,
    error,
    
    // Actions
    fetchUsers,
    fetchUser,
    createUser,
    updateUser,
    deleteUser,
    setCurrentUser,
    clearError,
  };
}; 