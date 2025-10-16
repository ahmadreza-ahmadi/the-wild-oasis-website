'use client';

import { ComponentProps } from 'react';
import { useFormStatus } from 'react-dom';

interface SubmitButtonProps extends ComponentProps<'button'> {
  label?: string;
  pendingLabel?: string;
}

function SubmitButton({
  label = 'Submit',
  pendingLabel = 'Submitting...',
  disabled,
  ...rest
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending || disabled}
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      {...rest}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

export default SubmitButton;
