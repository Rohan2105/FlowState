"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getFieldComponent } from './field-registry';
import { generateZodSchema } from './validation-registry';

interface FormRendererProps {
  projectId: string;
  modelName: string;
  fields: any[];
  title?: string;
  onSuccess?: () => void;
}

export const FormRenderer = ({ projectId, modelName, fields, title, onSuccess }: FormRendererProps) => {
  const schema = generateZodSchema(fields);
  type FormData = z.infer<typeof schema>;
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`http://localhost:4001/api/dynamic/${projectId}/${modelName}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Saved successfully!');
        if (onSuccess) onSuccess();
      } else {
        const errText = await response.text();
        console.error('Server returned:', response.status, errText);
        throw new Error(`Failed to submit form: ${response.status} ${errText}`);
      }
    } catch (error: any) {
      console.error('Submit error:', error);
      alert('Error submitting form: ' + error.message);
    }
  };

  return (
    <div className="bg-black/40 border border-white/10 p-6 rounded-2xl w-full max-w-lg mx-auto">
      {title && <h3 className="text-xl font-bold text-white mb-6">{title}</h3>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {fields.map((field) => {
          const FieldComponent = getFieldComponent(field.type);
          const typeAttr = field.type === 'int' || field.type === 'float' ? 'number' : field.type === 'date' ? 'date' : 'text';
          
          return (
            <div key={field.name} className="flex flex-col gap-1">
              <label className="text-sm font-medium text-white/80 capitalize">
                {field.name} {field.isRequired && <span className="text-red-500">*</span>}
              </label>
              <FieldComponent 
                {...register(field.name)}
                type={typeAttr}
                className="bg-black/50 border-white/20 text-white placeholder:text-white/40"
              />
              {errors[field.name] && (
                <span className="text-red-400 text-xs">{(errors[field.name] as any)?.message as string}</span>
              )}
            </div>
          );
        })}
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 bg-white text-black font-medium py-3 rounded-xl hover:bg-white/90 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
};
