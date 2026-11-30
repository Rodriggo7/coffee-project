/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as userService from '../services/user.service.js';
import { useAuth } from './AuthContext.jsx';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // 1. OBTENER USUARIOS (GET - solo para administradores)
  const fetchUsers = useCallback(async () => {
    if (user?.role !== 'admin' || !localStorage.getItem('auth_token')) {
      setUsers([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const rawData = await userService.getAllUsers();
      const adaptedUsers = rawData.map((u) => ({
        ...u,
        id: u._id,
        status: u.isActive === false ? 'inactive' : 'active'
      }));

      setUsers(adaptedUsers);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    } finally {
      setLoading(false);
    }
  }, [user?.role]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // 2. CREAR USUARIO (POST /api/users - protegido para admin)
  const addUser = async (userData) => {
    try {
      const payload = {
        name: userData.name,
        email: userData.email,
        password: userData.password || "123456",
        role: userData.role || 'client',
        phone: userData.phone || "",
        isActive: userData.status !== undefined ? userData.status === 'active' : true
      };

      await userService.createUser(payload);
      await fetchUsers();
      return true;
    } catch (error) {
      alert("Error: " + error.message);
      return false;
    }
  };

  // 3. EDITAR USUARIO (PUT)
  const updateUser = async (id, userData) => {
    try {
      const payload = {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || "",
        role: userData.role,
        isActive: userData.status !== undefined ? userData.status === 'active' : userData.isActive
      };

      await userService.updateUser(id, payload);
      await fetchUsers();
      return true;
    } catch (error) {
      alert("Error: " + error.message);
      return false;
    }
  };

  // 4. BORRAR USUARIO (DELETE)
  const deleteUser = async (id) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return true;
    } catch (error) {
      alert("Error: " + error.message);
      return false;
    }
  };

  return (
    <UserContext.Provider value={{ users, loading, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);