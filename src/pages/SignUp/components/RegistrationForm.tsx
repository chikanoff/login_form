import { useUnit } from 'effector-react';
import { MaskedInput } from 'antd-mask-input';
import { Form, Input, Button, Spin, Alert, Typography, Flex, Checkbox, Divider } from 'antd';
import {
  $contactName,
  $email,
  $password,
  $phone,
  $inn,
  $companyInfo,
  $isLoading,
  $apiError,
  $isSubmitting,
  $visibleErrors,
  $isFormValid,
  $acceptPolicy,
  $acceptMarketing,
  $resetKey,
  contactNameChanged,
  emailChanged,
  passwordChanged,
  phoneChanged,
  innChanged,
  fieldTouched,
  acceptPolicyChanged,
  acceptMarketingChanged,
  formSubmitted,
} from '../../../store/registration';

const { Text } = Typography;

const RegistrationForm = () => {
  const [
    contactName, email, password, phone, inn,
    companyInfo, isLoading, apiError, isSubmitting,
    visibleErrors, isFormValid,
    acceptPolicy, acceptMarketing, resetKey,
  ] = useUnit([
    $contactName, $email, $password, $phone, $inn,
    $companyInfo, $isLoading, $apiError, $isSubmitting,
    $visibleErrors, $isFormValid,
    $acceptPolicy, $acceptMarketing, $resetKey,
  ]);

  const [
    onContactNameChange, onEmailChange, onPasswordChange,
    onPhoneChange, onInnChange, onFieldTouched,
    onAcceptPolicyChange, onAcceptMarketingChange,
    onSubmit,
  ] = useUnit([
    contactNameChanged, emailChanged, passwordChanged,
    phoneChanged, innChanged, fieldTouched,
    acceptPolicyChanged, acceptMarketingChanged,
    formSubmitted,
  ]);

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <Flex vertical style={{ width: '100%' }}>
      <Divider styles={{ rail: { borderBlockStartWidth: 2, borderBlockStartStyle: 'solid', borderBlockStartColor: '#ccd9e5' } }} style={{ marginBottom: 40 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Присоединиться
        </Typography.Title>
      </Divider>

      {apiError && (
        <Alert
          title="Ошибка загрузки данных"
          description={apiError}
          type="error"
          showIcon
          closable
          style={{ marginBottom: 24 }}
        />
      )}

      <Form onFinish={handleSubmit} style={{ width: '100%' }}>
        <Form.Item
          validateStatus={visibleErrors.contactName ? 'error' : ''}
          help={visibleErrors.contactName || '\u00A0'}
        >
          <Input
            value={contactName}
            onChange={(e) => onContactNameChange(e.target.value)}
            onBlur={() => onFieldTouched('contactName')}
            placeholder="Имя контактного лица"
          />
        </Form.Item>

        <Form.Item
          validateStatus={visibleErrors.email ? 'error' : ''}
          help={visibleErrors.email || '\u00A0'}
        >
          <Input
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            onBlur={() => onFieldTouched('email')}
            placeholder="Email"
            type="email"
          />
        </Form.Item>

        <Form.Item
          validateStatus={visibleErrors.password ? 'error' : ''}
          help={visibleErrors.password || '\u00A0'}
        >
          <Input.Password
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            onBlur={() => onFieldTouched('password')}
            placeholder="Пароль (минимум 8 символов)"
          />
        </Form.Item>

        <Form.Item
          validateStatus={visibleErrors.phone ? 'error' : ''}
          help={visibleErrors.phone || '\u00A0'}
        >
          <MaskedInput
            key={resetKey}
            mask="+{7} (000) 000-00-00"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            onBlur={() => onFieldTouched('phone')}
          />
        </Form.Item>

        <Text strong style={{ display: 'block', marginBottom: 10 }}>
          Компания
        </Text>

        <Form.Item
          validateStatus={visibleErrors.inn ? 'error' : ''}
          help={visibleErrors.inn || '\u00A0'}
        >
          <Spin spinning={isLoading}>
            <Input
              value={inn}
              onChange={(e) => onInnChange(e.target.value)}
              onBlur={() => onFieldTouched('inn')}
              placeholder="ИНН (10 или 12 цифр)"
              maxLength={12}
            />
          </Spin>
        </Form.Item>
        <Flex vertical gap={8} style={{ marginBottom: 10 }}>
          <Flex vertical>
            <Text type="secondary" style={{ fontSize: 12 }}>Наименование компании</Text>
            <Text>{companyInfo.companyName || '—'}</Text>
          </Flex>
          <Flex vertical>
            <Text type="secondary" style={{ fontSize: 12 }}>Юридический адрес</Text>
            <Text>{companyInfo.legalAddress || '—'}</Text>
          </Flex>
          <Flex gap={24}>
            <Flex vertical>
              <Text type="secondary" style={{ fontSize: 12 }}>КПП</Text>
              <Text>{companyInfo.kpp || '—'}</Text>
            </Flex>
            <Flex vertical>
              <Text type="secondary" style={{ fontSize: 12 }}>ОГРН</Text>
              <Text>{companyInfo.ogrn || '—'}</Text>
            </Flex>
            <Flex vertical>
              <Text type="secondary" style={{ fontSize: 12 }}>ОКВЭД</Text>
              <Text>{companyInfo.okved || '—'}</Text>
            </Flex>
          </Flex>
        </Flex>
        
        <Flex vertical gap={10}>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={isSubmitting}
            disabled={!isFormValid}
            size='large'
          >
            Присоединиться
          </Button>

          <Flex gap={8} align="flex-start">
            <Checkbox
              checked={acceptPolicy}
              onChange={(e) => onAcceptPolicyChange(e.target.checked)}
              style={{ marginTop: 2 }}
            />
            <Text style={{ fontSize: 13, lineHeight: '16px' }}>
              Я прочитал и принимаю{' '}
              <a href="https://ipotolok24.ru/policy" target="_blank" rel="noreferrer">
                Политику обработки персональных данных
              </a>
              ,{' '}
              <a href="https://ipotolok24.ru/license" target="_blank" rel="noreferrer">
                Лицензионное соглашение
              </a>
              {' '}и{' '}
              <a href="https://ipotolok24.ru/agreement" target="_blank" rel="noreferrer">
                Соглашение об использовании сайта
              </a>
            </Text>
          </Flex>

          <Flex gap={8} align="flex-start" style={{ marginBottom: 20 }}>
            <Checkbox
            checked={acceptMarketing}
            onChange={(e) => onAcceptMarketingChange(e.target.checked)}
            />
            <Text style={{ fontSize: 13 }}>
              Согласен получать маркетинговые и рекламные материалы
            </Text>
          </Flex>
        </Flex>
      </Form>
    </Flex>
  );
};

export default RegistrationForm;
