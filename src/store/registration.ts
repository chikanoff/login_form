import { createStore, createEvent, createEffect, sample, combine } from 'effector';
import { debounce } from 'patronum';
import { fetchPartyByInn } from '../api/dadata/companies';
import { registrationSchema } from '../types/common/form';
import type {
  RegistrationFormValues,
  CompanyInfo,
  ValidationErrors,
  TouchedFields,
} from '../types/common/form';
import type { DadataCompany, DadataSuggestResponse } from '../types/api/dadata';

// events

export const contactNameChanged = createEvent<string>();
export const emailChanged = createEvent<string>();
export const passwordChanged = createEvent<string>();
export const phoneChanged = createEvent<string>();
export const innChanged = createEvent<string>();
export const fieldTouched = createEvent<string>();
export const acceptPolicyChanged = createEvent<boolean>();
export const acceptMarketingChanged = createEvent<boolean>();
export const formSubmitted = createEvent();
export const formReset = createEvent();
export const showSuccess = createEvent<string>();
export const showError = createEvent<string>();

// effects

export const fetchPartyFx = createEffect<string, DadataSuggestResponse, Error>(
  async (inn) => fetchPartyByInn(inn),
);

export const submitFormFx = createEffect<RegistrationFormValues, void, Error>(
  async (values) => {
    console.log('Отправленные данные:', values);
    await new Promise((resolve) => setTimeout(resolve, 500));  
    formReset(); // reset form after submission
  },
);

// stores

export const $contactName = createStore('')
  .on(contactNameChanged, (_, v) => v)
  .reset(formReset);

export const $email = createStore('')
  .on(emailChanged, (_, v) => v)
  .reset(formReset);

export const $password = createStore('')
  .on(passwordChanged, (_, v) => v)
  .reset(formReset);

export const $phone = createStore('')
  .on(phoneChanged, (_, v) => v)
  .reset(formReset);

export const $inn = createStore('')
  .on(innChanged, (_, v) => v.replace(/\D/g, ''))
  .reset(formReset);

export const $acceptPolicy = createStore(false)
  .on(acceptPolicyChanged, (_, v) => v)
  .reset(formReset);

export const $acceptMarketing = createStore(false)
  .on(acceptMarketingChanged, (_, v) => v)
  .reset(formReset);

const emptyCompanyInfo: CompanyInfo = {
  companyName: '',
  legalAddress: '',
  kpp: '',
  ogrn: '',
  okved: '',
};

export const $companyInfo = createStore<CompanyInfo>(emptyCompanyInfo)
  .on(fetchPartyFx.doneData, (_, response) => {
    const company: DadataCompany | undefined = response.suggestions[0];
    if (!company) return emptyCompanyInfo;

    const { data } = company;
    return {
      companyName: data.name.short_with_opf,
      legalAddress: data.address?.value ?? '',
      kpp: data.kpp ?? '',
      ogrn: data.ogrn ?? '',
      okved: data.okved ?? '',
    };
  })
  .on($inn, (prev, inn) => (inn.length != 10 && inn.length != 12 ? emptyCompanyInfo : prev))
  .reset(formReset);

export const $resetKey = createStore(0)
  .on(formReset, (n) => n + 1);

// loading and api errors

export const $isLoading = fetchPartyFx.pending;

export const $apiError = createStore<string | null>(null)
  .on(fetchPartyFx.failData, (_, error) => error.message)
  .on(fetchPartyFx, () => null)
  .reset(formReset);

export const $isSubmitting = submitFormFx.pending;

// validation through Zod

export const $touched = createStore<TouchedFields>({})
  .on(fieldTouched, (state, field) => ({ ...state, [field]: true }))
  .reset(formReset);

const $userFields = combine({
  contactName: $contactName,
  email: $email,
  password: $password,
  phone: $phone,
  inn: $inn,
});

export const $validationErrors = $userFields.map((fields): ValidationErrors => {
  const result = registrationSchema.safeParse(fields);
  if (result.success) return {};

  const errors: ValidationErrors = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0]) as keyof ValidationErrors;
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
});

export const $visibleErrors = combine(
  $validationErrors,
  $touched,
  (errors, touched) => {
    const visible: ValidationErrors = {};
    for (const [field, message] of Object.entries(errors)) {
      if (touched[field as keyof TouchedFields]) {
        visible[field as keyof ValidationErrors] = message;
      }
    }
    return visible;
  },
);

export const $isFormValid = combine(
  $validationErrors,
  $acceptPolicy,
  (errors, accepted) => Object.keys(errors).length === 0 && accepted,
);

// form data

export const $formValues = combine(
  $userFields,
  $companyInfo,
  (fields, companyInfo): RegistrationFormValues => ({
    ...fields,
    companyInfo,
  }),
);

// business logic

// debounce inn input
const innDebounced = debounce(innChanged, 300);

sample({
  clock: fetchPartyFx.doneData,
  filter: (response) => response.suggestions.length === 0,
  fn: () => 'Компания с таким ИНН не найдена',
  target: showError,
});

sample({
  clock: innDebounced,
  source: $inn,
  filter: (inn) => inn.length === 10 || inn.length === 12,
  target: fetchPartyFx,
});

// set all fields as touched on submit
sample({
  clock: formSubmitted,
  fn: (): TouchedFields => ({
    contactName: true,
    email: true,
    password: true,
    phone: true,
    inn: true,
  }),
  target: $touched,
});

// submit form if valid
sample({
  clock: formSubmitted,
  source: { values: $formValues, isValid: $isFormValid },
  filter: ({ isValid }) => isValid,
  fn: ({ values }) => values,
  target: submitFormFx,
});

// notification events

submitFormFx.doneData.watch(() => {
  showSuccess('Регистрация прошла успешно!');
});

submitFormFx.failData.watch((error) => {
  showError(`Ошибка отправки: ${error.message}`);
});
