import React, { useState } from 'react';
import { ConfigProvider, theme } from 'antd';
import LoginPage from './LoginPage';
import MainLayout from './MainLayout';

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [styleMode, setStyleMode] = useState('antd'); 
  const [darkMode, setDarkMode] = useState(true);

  const isMui = styleMode === 'mui';
  const primaryColor = '#1677ff';

  const appTheme = {
    algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: primaryColor,
      borderRadius: isMui ? 4 : 8,
      fontFamily: isMui ? "'Roboto', 'Inter', sans-serif" : "'Inter', sans-serif",
      ...(isMui && !darkMode ? { colorBgContainer: '#ffffff', colorTextBase: '#1c1b1f' } : {}),
      ...(isMui && darkMode  ? { colorBgContainer: '#1c1b1f', colorTextBase: '#ece6f0' } : {}),
    },
    components: isMui ? {
      Button: { borderRadius: 100 },
      Input: { activeBorderColor: primaryColor, hoverBorderColor: primaryColor },
    } : {},
  };

  return (
    <ConfigProvider theme={appTheme}>
      {loggedIn
        ? <MainLayout
            onLogout={() => setLoggedIn(false)}
            styleMode={styleMode}
            setStyleMode={setStyleMode}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            primaryColor={primaryColor}
          />
        : <LoginPage
            onLogin={() => setLoggedIn(true)}
            styleMode={styleMode}
            setStyleMode={setStyleMode}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            primaryColor={primaryColor}
          />
      }
    </ConfigProvider>
  );
};

export default App;
