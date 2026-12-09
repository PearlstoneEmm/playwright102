export interface InputFormData {
  name: string;
  email: string;
  password: string;
  company: string;
  website: string;
  country: string;
  city: string;
  address1: string;
  address2: string;
  state: string;
  zip: string;
}

export const validFormData: InputFormData = {
  name: 'Test User',
  email: 'test.user@example.com',
  password: 'Passw0rd!123',
  company: 'Example Corp',
  website: 'https://www.example.com',
  country: 'United States',
  city: 'San Francisco',
  address1: '1 Sutter Street',
  address2: 'Suite 500',
  state: 'California',
  zip: '94104',
};

export const inputFormMessages = {
  requiredField: 'Please fill out this field.',
  success: 'Thanks for contacting us, we will get back to you shortly.',
};
