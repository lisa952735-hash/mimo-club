import Taro from '@tarojs/taro';

const TOKEN_KEY = 'MIMO_TOKEN';
const USER_INFO_KEY = 'MIMO_USER_INFO';

export const getAuthToken = () => {
  return Taro.getStorageSync(TOKEN_KEY);
};

export const setAuthToken = (token: string) => {
  Taro.setStorageSync(TOKEN_KEY, token);
};

export const getUserInfo = () => {
  return Taro.getStorageSync(USER_INFO_KEY);
};

export const setUserInfo = (userInfo: any) => {
  Taro.setStorageSync(USER_INFO_KEY, userInfo);
};

export const logout = () => {
  Taro.removeStorageSync(TOKEN_KEY);
  Taro.removeStorageSync(USER_INFO_KEY);
};

export const isLoggedIn = () => {
  return !!getAuthToken();
};

export const loginWithWechat = async () => {
  try {
    const { code } = await Taro.login();
    // Here you would typically call your backend with the code to get a token
    console.log('Wechat login code:', code);
    
    // Simulating a successful login for now
    const mockToken = 'mock_token_' + Math.random().toString(36).substr(2);
    setAuthToken(mockToken);
    
    return { success: true, token: mockToken };
  } catch (error) {
    console.error('Wechat login failed:', error);
    return { success: false, error };
  }
};
