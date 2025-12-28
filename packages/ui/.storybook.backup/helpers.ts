/**
 * Storybook helper utilities
 */

/**
 * Generate mock data for stories
 */
export const mockData = {
  user: {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  },
  users: [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com' },
  ],
  items: [
    { id: 1, label: 'Item 1', value: 'value1' },
    { id: 2, label: 'Item 2', value: 'value2' },
    { id: 3, label: 'Item 3', value: 'value3' },
  ],
};

/**
 * Common story args that can be reused
 */
export const commonArgs = {
  disabled: {
    control: 'boolean',
    description: 'Whether the component is disabled',
  },
  className: {
    control: 'text',
    description: 'Additional CSS classes',
  },
};

/**
 * Common argTypes for form components
 */
export const formArgTypes = {
  ...commonArgs,
  placeholder: {
    control: 'text',
    description: 'Placeholder text',
  },
  required: {
    control: 'boolean',
    description: 'Whether the field is required',
  },
};

/**
 * Common argTypes for button-like components
 */
export const buttonArgTypes = {
  ...commonArgs,
  variant: {
    control: 'select',
    description: 'Visual style variant',
  },
  size: {
    control: 'select',
    description: 'Size of the component',
  },
};

/**
 * Generate a random string
 */
export const randomString = (length = 10): string => {
  return Math.random().toString(36).substring(2, length + 2);
};

/**
 * Generate a random number
 */
export const randomNumber = (min = 0, max = 100): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

