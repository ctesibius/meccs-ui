# Input

## Description

A text input component with floating labels, error states, helper text, and multiple size variants. Includes built-in OTP input components for verification codes.

## Visual Design

- **Sizes**: `sm`, `default`, `lg`
- **Features**:
  - Floating label that animates on focus/value
  - 3D raised effect with shadows
  - Focus glow effect matching design system
  - Error state with destructive colors
  - Helper text support
  - Required indicator
  - Dark mode optimized

## Use Cases

- Form inputs
- Text fields
- Search inputs
- Email/password inputs
- OTP verification codes
- Number inputs (use NumberField for specialized number input)

## API

### Props

#### Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| label | `string` | - | **Required** - Label text (becomes floating label) |
| required | `boolean` | `false` | Show required indicator (*) |
| error | `boolean` | `false` | Error state styling |
| helperText | `string` | - | Helper text below input |
| id | `string` | - | Input ID (auto-generated if not provided) |
| placeholder | `string` | - | Placeholder text (defaults to label if not provided) |
| className | `string` | - | Additional CSS classes |
| ...props | `InputHTMLAttributes` | - | All standard input HTML attributes |

#### InputOTP

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| maxLength | `number` | - | Maximum number of characters |
| containerClassName | `string` | - | Classes for container |
| className | `string` | - | Additional CSS classes |

#### InputOTPGroup

Container for OTP input slots.

#### InputOTPSlot

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| index | `number` | - | **Required** - Slot index |
| className | `string` | - | Additional CSS classes |

#### InputOTPSeparator

Visual separator between OTP groups.

### Exported Components

- `Input` - Main text input with floating label
- `InputOTP` - OTP input container
- `InputOTPGroup` - Group of OTP slots
- `InputOTPSlot` - Individual OTP character slot
- `InputOTPSeparator` - Separator between groups

## Examples

### Basic Input

```typescript
import { Input } from '@ctesibius/meccs-ui';

<Input label="Email" type="email" />
```

### With Error

```typescript
<Input 
  label="Email" 
  type="email" 
  error 
  helperText="Please enter a valid email address" 
/>
```

### Required Field

```typescript
<Input label="Name" required />
```

### Size Variants

```typescript
<Input label="Small" size="sm" />
<Input label="Default" size="default" />
<Input label="Large" size="lg" />
```

### OTP Input

```typescript
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@ctesibius/meccs-ui';

<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

## Validation

The meccs-ui library provides comprehensive validation utilities for all input types. Use these validation functions and hooks to implement consistent validation across your forms.

### Validation Functions

Import validation functions from `@ctesibius/meccs-ui`:

```typescript
import { 
  validateEmail, 
  validatePassword, 
  validateNumber, 
  validateText, 
  validateBoolean,
  validateDate,
  validateUrl,
  validatePhone,
  getPasswordStrength
} from '@ctesibius/meccs-ui';
```

### Email Input Validation

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { validateEmail } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function EmailInput() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const handleBlur = () => {
    const result = validateEmail(email, { required: true });
    if (!result.isValid) {
      setError(result.error);
    } else {
      setError(undefined);
    }
  };

  return (
    <Input
      label="Email"
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      onBlur={handleBlur}
      error={!!error}
      helperText={error}
      required
    />
  );
}
```

### Password Input Validation

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { validatePassword, getPasswordStrength } from '@ctesibius/meccs-ui';
import { useState } from 'react';
import { Progress } from '@ctesibius/meccs-ui';

function PasswordInput() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = getPasswordStrength(password);

  const handleBlur = () => {
    const result = validatePassword(password, {
      required: true,
      minLength: 8,
      requireUppercase: true,
      requireNumber: true,
      requireSpecialChar: true
    });
    if (!result.isValid) {
      setError(result.error);
    } else {
      setError(undefined);
    }
  };

  return (
    <div className="space-y-2">
      <Input
        label="Password"
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setError(undefined);
        }}
        onBlur={handleBlur}
        error={!!error}
        helperText={error}
        required
      />
      {password && (
        <div className="space-y-1">
          <Progress value={passwordStrength.strength} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Password strength: <span className={passwordStrength.color.replace("bg-", "text-")}>
              {passwordStrength.label}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
```

### Number Input Validation

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { validateNumber } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function NumberInput() {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();

  const handleBlur = () => {
    const result = validateNumber(value, {
      required: true,
      min: 0,
      max: 100,
      integer: true,
      positive: true
    });
    if (!result.isValid) {
      setError(result.error);
    } else {
      setError(undefined);
    }
  };

  return (
    <Input
      label="Age"
      type="number"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleBlur}
      error={!!error}
      helperText={error}
      required
    />
  );
}
```

### Text Input Validation

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { validateText } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function TextInput() {
  const [name, setName] = useState('');
  const [error, setError] = useState<string>();

  const handleBlur = () => {
    const result = validateText(name, {
      required: true,
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s]+$/,
      patternMessage: 'Name can only contain letters and spaces'
    });
    if (!result.isValid) {
      setError(result.error);
    } else {
      setError(undefined);
    }
  };

  return (
    <Input
      label="Full Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      onBlur={handleBlur}
      error={!!error}
      helperText={error}
      required
    />
  );
}
```

### Using Validation Hooks

For a more React-friendly approach, use the validation hooks:

#### Single Field Hook

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { useEmailValidation } from '@ctesibius/meccs-ui';

function EmailInput() {
  const { value, error, isValid, setValue, validate } = useEmailValidation('', {
    required: true
  });

  return (
    <Input
      label="Email"
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={validate}
      error={!isValid}
      helperText={error}
      required
    />
  );
}
```

#### Multi-Field Form Hook

```typescript
import { Input } from '@ctesibius/meccs-ui';
import { useValidation, validateEmail, validatePassword } from '@ctesibius/meccs-ui';
import { Button } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { fields, validateField, isFormValid } = useValidation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailResult = validateField('email', email, (val) => 
      validateEmail(val, { required: true })
    );
    
    const passwordResult = validateField('password', password, (val) =>
      validatePassword(val, { required: true, minLength: 6 })
    );

    if (emailResult.isValid && passwordResult.isValid) {
      // Submit form
      console.log('Form is valid!');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={() => validateField('email', email, (val) => 
          validateEmail(val, { required: true })
        )}
        error={!fields.email?.isValid}
        helperText={fields.email?.error}
        required
      />
      
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => validateField('password', password, (val) =>
          validatePassword(val, { required: true, minLength: 6 })
        )}
        error={!fields.password?.isValid}
        helperText={fields.password?.error}
        required
      />
      
      <Button type="submit" disabled={!isFormValid}>
        Sign In
      </Button>
    </form>
  );
}
```

### Available Validation Functions

| Function | Purpose | Common Options |
|----------|---------|----------------|
| `validateEmail` | Email validation | `required`, `customMessage` |
| `validatePassword` | Password validation | `required`, `minLength`, `maxLength`, `requireUppercase`, `requireLowercase`, `requireNumber`, `requireSpecialChar` |
| `getPasswordStrength` | Calculate password strength | Returns `strength` (0-100), `label`, `color` |
| `validateNumber` | Number validation | `required`, `min`, `max`, `integer`, `positive` |
| `validateText` | Text validation | `required`, `minLength`, `maxLength`, `pattern`, `patternMessage` |
| `validateBoolean` | Boolean validation | `required`, `mustBeTrue` |
| `validateDate` | Date validation | `required`, `minDate`, `maxDate` |
| `validateUrl` | URL validation | `required`, `protocols` |
| `validatePhone` | Phone validation | `required`, `pattern` |

### Validation Hooks

| Hook | Purpose | Returns |
|------|---------|---------|
| `useValidation` | Multi-field form validation | `fields`, `validateField`, `validateAll`, `isFormValid`, etc. |
| `useFieldValidation` | Single field validation | `value`, `error`, `isValid`, `setValue`, `validate`, `reset` |
| `useEmailValidation` | Email field hook | Same as `useFieldValidation` with email validator |
| `usePasswordValidation` | Password field hook | Same as `useFieldValidation` with password validator |
| `useNumberValidation` | Number field hook | Same as `useFieldValidation` with number validator |
| `useTextValidation` | Text field hook | Same as `useFieldValidation` with text validator |
| `useBooleanValidation` | Boolean field hook | Same as `useFieldValidation` with boolean validator |

## Accessibility

- Proper label association via `aria-labelledby`
- Error state communicated via `aria-invalid`
- Helper text linked via `aria-describedby`
- Required fields indicated with asterisk and `aria-label`
- Keyboard navigation fully supported
- Focus states clearly visible

## Related Components

- **Textarea** - For multi-line text input (see [Input vs Textarea](#input-vs-textarea))
- **NumberField** - For numeric input with controls
- **Select** - For dropdown selection
- **Label** - Standalone label component

## Input vs Textarea

**Input** and **Textarea** both handle text input but serve different purposes:

- **Input**: Single-line text input with floating label, error states, and helper text
- **Textarea**: Multi-line text input for longer content (comments, descriptions, messages)

Use Input for short text (names, emails, search). Use Textarea for longer content (comments, descriptions, notes).

## Implementation Details

- **Floating Label**: Uses CSS transitions and `:placeholder-shown` pseudo-class
- **State Management**: Controlled or uncontrolled via standard input props
- **Focus Effects**: Custom shadow and border glow using color-mix
- **Error States**: Destructive color scheme with matching focus effects
- **OTP Input**: Uses `input-otp` library under the hood

