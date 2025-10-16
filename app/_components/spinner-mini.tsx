import { ComponentProps } from 'react';

function SpinnerMini({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={`spinner-mini ${className}`} {...rest}></div>;
}

export default SpinnerMini;
