import { useState, useCallback } from 'react';
import Taro from '@tarojs/taro';
import * as authUtils from '../utils/auth';

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(authUtils.isLoggedIn());
  const [showLoginModal, setShowLoginModal] = useState(false);

  const checkAuth = useCallback((action: () => void) => {
    if (authUtils.isLoggedIn()) {
      action();
    } else {
      setShowLoginModal(true);
    }
  }, []);

  const handleLoginSuccess = useCallback(() => {
    // This would ideally be called after getting the token from the backend
    // using the phone number encrypted data
    authUtils.setAuthToken('mock_token_' + Date.now());
    setIsLoggedIn(true);
    setShowLoginModal(false);
    Taro.showToast({ title: 'Welcome to MIMO', icon: 'success' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowLoginModal(false);
  }, []);

  const logout = useCallback(() => {
    authUtils.logout();
    setIsLoggedIn(false);
  }, []);

  return {
    isLoggedIn,
    showLoginModal,
    checkAuth,
    handleLoginSuccess,
    handleCloseModal,
    logout
  };
};
