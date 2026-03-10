import React from 'react';
import { Form, Input, Button, Checkbox, Typography, Carousel, Segmented, Switch, Space } from 'antd';
import { UserOutlined, LockOutlined, AntDesignOutlined, GoogleOutlined, SunOutlined, MoonOutlined } from '@ant-design/icons';
import './index.css';

const { Title, Text, Link } = Typography;

const LoginPage = ({ onLogin, styleMode, setStyleMode, darkMode, setDarkMode, primaryColor }) => {
  const onFinish = () => {
    if (onLogin) onLogin();
  };

  const wrapperClass = `login-page-wrapper ${styleMode} ${darkMode ? 'dark' : 'light'}`;

  return (
    <div className={wrapperClass}>
      <div className="login-side">
        <div className="theme-switcher-container">
          <Segmented
            options={[
              { label: 'Ant Design', value: 'antd', icon: <AntDesignOutlined /> },
              { label: 'MUI Style', value: 'mui', icon: <GoogleOutlined /> },
            ]}
            value={styleMode}
            onChange={setStyleMode}
          />

          <Space align="center" className="dark-toggle">
            <SunOutlined style={{ color: darkMode ? '#888' : '#faad14', fontSize: 16 }} />
            <Switch checked={darkMode} onChange={setDarkMode} id="dark-mode-toggle" />
            <MoonOutlined style={{ color: darkMode ? primaryColor : '#888', fontSize: 16 }} />
          </Space>
        </div>

        <div className="login-form-container">
          <div className="login-header">
            <Title level={2} style={{ marginTop: '24px', marginBottom: '8px' }}>
              Welcome Back
            </Title>
            <Text type="secondary">Sign in to your account to continue</Text>
          </div>

          <Form
            name="login_form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item name="username">
              <Input prefix={<UserOutlined />} placeholder="Username or Email" />
            </Form.Item>
            <Form.Item name="password">
              <Input.Password prefix={<LockOutlined />} placeholder="Password" />
            </Form.Item>

            <Form.Item>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
                <Link href="">Forgot password?</Link>
              </div>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block className="login-form-button">
                Sign In
              </Button>
            </Form.Item>

          </Form>
        </div>
      </div>

      <div className="carousel-side">
        <Carousel autoplay effect="fade" speed={1000} autoplaySpeed={5000}>
          <div className="carousel-slide">
            <img src="/images/carousel_1.png" alt="Office space" />
            <div className="carousel-content">
              <Title level={1}>Focus on Excellence</Title>
              <Text>Do you know where your actives are?</Text>
            </div>
          </div>
          <div className="carousel-slide">
            <img src="/images/carousel_2.png" alt="Tech workspace" />
            <div className="carousel-content">
              <Title level={1}>Innovative Solutions</Title>
              <Text>Empowering teams with cutting-edge technology and seamless workflows.</Text>
            </div>
          </div>
          <div className="carousel-slide">
            <img src="/images/carousel_3.png" alt="Landscape" />
            <div className="carousel-content">
              <Title level={1}>Clear Vision</Title>
              <Text>Experience a new level of productivity with our intuitive interface.</Text>
            </div>
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default LoginPage;
