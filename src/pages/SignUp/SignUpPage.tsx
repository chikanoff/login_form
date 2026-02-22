import { useEffect } from 'react';
import { Flex, Grid, Image, Typography, App as AntApp } from 'antd';
import RegistrationForm from './components/RegistrationForm';
import { showError, showSuccess } from '../../store/registration';

const { useBreakpoint } = Grid;
const { Link, Text } = Typography;

const SignUpPage = () => {
  const { message } = AntApp.useApp();
  const screens = useBreakpoint();

  const showBg = Boolean(screens.md);

  useEffect(() => {
    const unsubSuccess = showSuccess.watch((msg) => message.success(msg));
    const unsubError = showError.watch((msg) => message.error(msg));
    return () => {
      unsubSuccess();
      unsubError();
    };
  }, [message]);

  return (
    <Flex style={{ display: 'flex', height: '100vh', background: '#fff', padding: 20 }}>
      <Flex
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          width: showBg ? '50%' : '100%',
          flexShrink: 0,
        }}
      >
        <Flex
          vertical
          justify="space-between"
          align="center"
          style={{ maxWidth: 350, width: '100%', height: '100vh' }}
        >
          <Image
            src="/images/logo.svg"
            alt="Логотип"
            preview={false}
            height='auto'
            width='247px'
            style={{ display: 'block' }}
          />

          <RegistrationForm />

          <Flex>
            <Text style={{ fontSize: 15, lineHeight: '16px' }}>
              Уже есть аккаунт?{' '}
              <Link href="/login" type="secondary" style={{ fontSize: 15, color: '#008cea' }}>
                Войти в систему
              </Link>
            </Text>
          </Flex>


          <Flex
            justify="center"
            align="center"
            vertical
            gap={4}
            wrap="wrap"
          >
            <Link href="https://ipotolok24.ru/policy" target="_blank" type="secondary" style={{ fontSize: 10 }}>
              Политика обработки персональных данных и информации
            </Link>
            <Link href="https://ipotolok24.ru/license" target="_blank" type="secondary" style={{ fontSize: 10 }}>
              Лицензионное соглашение с конечным пользователем
            </Link>
            <Link href="https://ipotolok24.ru/agreement" target="_blank" type="secondary" style={{ fontSize: 10 }}>
              Соглашение об использовании сайта
            </Link>
          </Flex>
        </Flex>
      </Flex>

      {showBg && (
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            overflow: 'hidden',
            backgroundImage: 'url(/images/login-background.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      )}
    </Flex>
  );
};

export default SignUpPage;
