import React, { useState } from 'react';

const HeaderComponent = ({ props }: { props: any }) => (
  <h1 className="text-3xl font-bold mb-6 text-white">{props.title}</h1>
);

const FormComponent = ({ props }: { props: any }) => {
  const [formData, setFormData] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`http://localhost:4000/api/dynamic/${props.targetModel}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('Record created successfully!');
        setFormData({});
        // Dispatch custom event to trigger table reloads (in a real app, use SWR or React Query)
        window.dispatchEvent(new Event('dynamicDataUpdated'));
      } else {
        alert('Failed to create record.');
      }
    } catch (e) {
      console.error(e);
      alert('Error creating record.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white/5 border border-white/20 rounded-xl w-full max-w-xl shadow-xl flex flex-col gap-4">
      <h3 className="text-xl font-semibold text-white">{props.title || 'Create Record'}</h3>
      {props.fields?.map((field: any) => (
        <div key={field.name} className="flex flex-col gap-2">
          <label className="text-sm font-medium text-white/80">{field.label || field.name}</label>
          <input
            type={field.type === 'int' ? 'number' : 'text'}
            required={field.isRequired}
            value={formData[field.name] || ''}
            onChange={(e) => setFormData({ ...formData, [field.name]: field.type === 'int' ? parseInt(e.target.value) || 0 : e.target.value })}
            className="px-4 py-2 bg-black/40 border border-white/20 rounded-md text-white focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder={`Enter ${field.name}`}
          />
        </div>
      ))}
      <button disabled={isSubmitting} type="submit" className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-md font-medium transition-colors disabled:opacity-50">
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

import { TableRenderer } from './table-renderer';

const GenericFallback = ({ type }: { type: string }) => (
  <div className="p-4 border border-dashed border-white/20 text-white/50 rounded-lg bg-white/5 flex items-center justify-center">
    [ Placeholder for {type} component ]
  </div>
);

const CardComponent = ({ props }: { props: any }) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-6 shadow-lg">
    {props.title && <h3 className="text-xl font-semibold text-white mb-2">{props.title}</h3>}
    {props.description && <p className="text-white/60 text-sm mb-4">{props.description}</p>}
    <div className="text-white">
      {props.content || <GenericFallback type="card content" />}
    </div>
  </div>
);

const StatsComponent = ({ props }: { props: any }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {props.metrics?.map((metric: any, i: number) => (
      <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col">
        <span className="text-white/50 text-sm">{metric.label}</span>
        <span className="text-3xl font-bold text-white mt-2">{metric.value || '0'}</span>
      </div>
    )) || <GenericFallback type="stats" />}
  </div>
);

const ButtonComponent = ({ props }: { props: any }) => (
  <button className={`px-4 py-2 rounded-md transition-colors ${props.variant === 'destructive' ? 'bg-red-600 hover:bg-red-700 text-white' : props.variant === 'outline' ? 'border border-white/20 text-white hover:bg-white/10' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
    {props.label || 'Button'}
  </button>
);

const BadgeComponent = ({ props }: { props: any }) => (
  <span className="inline-flex items-center rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400 border border-blue-500/20">
    {props.label || 'Badge'}
  </span>
);

export const ComponentRegistry: Record<string, React.FC<any>> = {
  header: ({ props }) => (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-white tracking-tight">{props.title}</h1>
      {props.subtitle && <p className="text-white/60 mt-2">{props.subtitle}</p>}
    </div>
  ),
  table: TableRenderer,
  card: CardComponent,
  stats: StatsComponent,
  button: ButtonComponent,
  badge: BadgeComponent,
  form: FormComponent,
  page: () => <GenericFallback type="page layout" />,
  chart: () => <GenericFallback type="chart" />,
  list: () => <GenericFallback type="list" />,
  modal: () => <GenericFallback type="modal" />,
  input: () => <GenericFallback type="input" />,
  textarea: () => <GenericFallback type="textarea" />,
};
