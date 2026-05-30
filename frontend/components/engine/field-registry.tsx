import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Simple native wrappers for react-hook-form compatibility
const NativeSelect = React.forwardRef<HTMLSelectElement, any>((props, ref) => (
  <select ref={ref} {...props} className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
    <option value="">Select an option...</option>
    {props.options?.map((opt: any) => (
      <option key={opt.value} value={opt.value}>{opt.label}</option>
    ))}
  </select>
));
NativeSelect.displayName = 'NativeSelect';

const NativeCheckbox = React.forwardRef<HTMLInputElement, any>((props, ref) => (
  <input type="checkbox" ref={ref} {...props} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
));
NativeCheckbox.displayName = 'NativeCheckbox';

export const FieldRegistry: Record<string, any> = {
  'string': Input,
  'text': Input,
  'email': Input,
  'int': Input,
  'float': Input,
  'number': Input,
  'date': Input,
  'textarea': Textarea,
  'boolean': NativeCheckbox,
  'select': NativeSelect,
  'relation': NativeSelect, // Use select for relation fallback
};

export const getFieldComponent = (type: string) => {
  return FieldRegistry[type] || Input;
};
