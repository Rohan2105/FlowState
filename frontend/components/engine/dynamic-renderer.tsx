"use client";
import React, { useEffect, useState } from 'react';
import { ComponentRegistry } from './component-registry';
import { fetchDynamicData } from '@/lib/api-client';
import { FormRenderer } from './form-renderer';

interface DynamicComponentProps {
  type: string;
  props: any;
  id: string;
}

export const DynamicRenderer = ({ components, projectId, onNavigate }: { components: DynamicComponentProps[], projectId: string, onNavigate?: (route: string) => void }) => {
  return (
    <div className="space-y-8 w-full max-w-5xl mx-auto p-8">
      {components.map((comp) => (
        <DynamicComponent key={comp.id} config={comp} projectId={projectId} onNavigate={onNavigate} />
      ))}
    </div>
  );
};

const DynamicComponent = ({ config, projectId, onNavigate }: { config: DynamicComponentProps, projectId: string, onNavigate?: (route: string) => void }) => {
  if (config.type === 'form') {
    const targetModel = config.props.targetModel || config.props.model || config.props.source;
    return (
      <FormRenderer 
        projectId={projectId} 
        modelName={targetModel} 
        fields={config.props.fields || []} 
        title={config.props.title}
        onSuccess={() => {
          if (onNavigate && targetModel) {
            onNavigate(`/${targetModel.toLowerCase()}s`);
          }
        }}
      />
    );
  }

  const Component = ComponentRegistry[config.type] || ComponentRegistry.page; // Fallback
  const [data, setData] = useState<any[]>([]);

  const fetchData = () => {
    if (config.type === 'table') {
      const sourceModel = config.props.source || config.props.model;
      if (sourceModel) {
        fetchDynamicData(projectId, sourceModel).then((res) => {
          setData(res);
        });
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, [config, projectId]);

  if (!Component) {
    return <div className="p-4 border border-red-500 text-red-500 rounded-lg">Unknown component type: {config.type}</div>;
  }

  const targetModel = config.props.source || config.props.model || 'item';

  const handleNavigateToCreate = () => {
    if (onNavigate) {
      onNavigate(`/${targetModel.toLowerCase()}s/new`);
    }
  };

  const handleNavigateToEdit = (id: string) => {
    if (onNavigate) {
      onNavigate(`/${targetModel.toLowerCase()}s/${id}/edit`);
    }
  };

  return <Component 
    props={config.props} 
    data={data} 
    projectId={projectId}
    onRefresh={fetchData}
    onNavigateToCreate={handleNavigateToCreate} 
    onNavigateToEdit={handleNavigateToEdit}
  />;
};
