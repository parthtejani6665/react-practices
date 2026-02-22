import type { RefObject } from 'react';

interface FocusInputProps {
  label: string;
  // Use React.RefObject to properly type the incoming ref
  ref: RefObject<HTMLInputElement | null>;
}

const FocusInput = ({ label, ref }: FocusInputProps) => {
  return (
    <div style={{ margin: '10px 0' }}>
      <label style={{ display: 'block', fontWeight: 'bold' }}>{label}</label>
      <input 
        ref={ref} 
        type="text" 
        placeholder="Waiting for focus..." 
        style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
    </div>
  );
};

export default FocusInput;
