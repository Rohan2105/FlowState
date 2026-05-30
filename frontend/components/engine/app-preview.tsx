import React, { useState } from 'react';
import { DynamicRenderer } from './dynamic-renderer';

export const AppPreview = ({ metadata, projectId }: { metadata: any, projectId: string }) => {
  const [currentRoute, setCurrentRoute] = useState<string>(metadata.frontend?.navigation?.[0]?.route || '/');

  const pages = metadata.frontend?.pages || {};
  
  // Find the active page based on route. Simple exact match for now.
  const activePage = Object.values(pages).find((p: any) => p.route === currentRoute) || Object.values(pages)[0] as any;

  if (!activePage) {
    return <div className="p-8 text-white/50">No pages defined.</div>;
  }

  return (
    <div className="flex flex-col h-full bg-black">
      <div className="flex bg-white/5 border-b border-white/10 px-4 py-2 gap-4">
        {metadata.frontend?.navigation?.map((nav: any) => (
          <button
            key={nav.route}
            onClick={() => setCurrentRoute(nav.route)}
            className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
              currentRoute === nav.route ? 'bg-blue-600 text-white' : 'text-white/60 hover:bg-white/10'
            }`}
          >
            {nav.label}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-6xl mx-auto w-full space-y-6">
          <h2 className="text-2xl font-bold text-white mb-6">{activePage.title}</h2>
          {activePage.components ? (
            <DynamicRenderer components={activePage.components} projectId={projectId} onNavigate={(route) => setCurrentRoute(route)} />
          ) : (
            <div className="text-white/50">No components on this page.</div>
          )}
        </div>
      </div>
    </div>
  );
};
