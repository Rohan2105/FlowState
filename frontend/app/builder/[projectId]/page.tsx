"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AppPreview } from '@/components/engine/app-preview';

export default function BuilderPage() {
  const { projectId } = useParams();
  const router = useRouter();
  const [metadata, setMetadata] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/metadata/${projectId}`);
        if (!res.ok) throw new Error('Metadata not found');
        const data = await res.json();
        setMetadata(data);
      } catch (err) {
        console.error(err);
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    if (projectId) {
      fetchMetadata();
    }
  }, [projectId, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-pulse">Loading Workspace...</div>
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text">
            FlowState Workspace
          </h1>
          <div className="flex gap-4">
            <button 
              onClick={async () => {
                try {
                  const res = await fetch(`http://localhost:4000/api/export/github`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId }) });
                  if (res.ok) alert('Exported to GitHub successfully!');
                  else alert('Failed to export to GitHub');
                } catch (e) {
                  console.error(e);
                  alert('Error exporting to GitHub');
                }
              }}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex justify-center items-center gap-2"
            >
              Export to GitHub
            </button>
            <button 
              onClick={async () => {
                try {
                  const res = await fetch(`http://localhost:4000/api/deploy/${projectId}/vercel`, { method: 'POST' });
                  if (res.ok) alert('Deployment initiated successfully!');
                  else alert('Failed to initiate deployment');
                } catch (e) {
                  console.error(e);
                  alert('Error deploying to Vercel');
                }
              }}
              className="flex-1 px-4 py-2 border border-white/20 hover:bg-white/10 text-white rounded-md transition-colors flex justify-center items-center gap-2"
            >
              Deploy to Vercel
            </button>
          </div>
        </div>

        <Tabs defaultValue="preview" className="w-full">
          <TabsList className="w-full bg-white/5 border border-white/10 p-1 rounded-xl mb-8">
            <TabsTrigger value="json" className="flex-1 rounded-lg">JSON Config</TabsTrigger>
            <TabsTrigger value="database" className="flex-1 rounded-lg">Database Schema</TabsTrigger>
            <TabsTrigger value="api" className="flex-1 rounded-lg">APIs</TabsTrigger>
            <TabsTrigger value="workflows" className="flex-1 rounded-lg">Workflows</TabsTrigger>
            <TabsTrigger value="preview" className="flex-1 rounded-lg">App Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="json" className="p-4 bg-black/50 border border-white/10 rounded-2xl">
            <pre className="text-sm font-mono text-blue-300 overflow-auto max-h-[70vh]">
              {JSON.stringify(metadata, null, 2)}
            </pre>
          </TabsContent>

          <TabsContent value="database" className="p-4 bg-black/50 border border-white/10 rounded-2xl">
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Visual Model View ({metadata?.backend?.models?.length || 0})</h2>
                  <div className="space-y-4">
                    {metadata?.backend?.models?.map((model: any) => (
                      <div key={model.name} className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <h3 className="font-bold text-lg text-purple-400 mb-2">{model.name}</h3>
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b border-white/10 text-white/50">
                              <th className="pb-2">Field</th>
                              <th className="pb-2">Type</th>
                              <th className="pb-2">Required</th>
                              <th className="pb-2">Unique</th>
                            </tr>
                          </thead>
                          <tbody>
                            {model.fields.map((f: any) => (
                              <tr key={f.name} className="border-b border-white/5">
                                <td className="py-2">{f.name}</td>
                                <td className="py-2 font-mono text-blue-300">{f.type}</td>
                                <td className="py-2">{f.isRequired ? 'Yes' : 'No'}</td>
                                <td className="py-2">{f.isUnique ? 'Yes' : 'No'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-4">Raw Prisma Schema</h2>
                  <div className="p-4 bg-black/80 rounded-xl border border-white/10 h-full max-h-[70vh] overflow-auto">
                    <pre className="text-sm font-mono text-green-400">
                      {metadata?.generated?.prisma || '// Prisma schema will be generated here'}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="api" className="p-4 bg-black/50 border border-white/10 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">REST APIs</h2>
            <div className="space-y-4">
              {metadata?.backend?.models?.map((model: any) => (
                <div key={model.name} className="p-4 bg-white/5 rounded-xl border border-white/10 font-mono text-sm">
                  <div className="text-green-400 mb-1">GET /api/dynamic/{projectId}/{model.name}</div>
                  <div className="text-green-400 mb-1">GET /api/dynamic/{projectId}/{model.name}/:id</div>
                  <div className="text-blue-400 mb-1">POST /api/dynamic/{projectId}/{model.name}</div>
                  <div className="text-yellow-400 mb-1">PUT /api/dynamic/{projectId}/{model.name}/:id</div>
                  <div className="text-red-400">DELETE /api/dynamic/{projectId}/{model.name}/:id</div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="workflows" className="p-4 bg-black/50 border border-white/10 rounded-2xl">
            <h2 className="text-xl font-semibold mb-4">Automations</h2>
            {metadata?.workflows?.length ? (
              <div className="space-y-4">
                {metadata.workflows.map((wf: any, idx: number) => (
                  <div key={wf.id || idx} className="p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col gap-4">
                    <div className="font-bold text-lg">{wf.name || `Workflow ${idx + 1}`}</div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                        Trigger: {typeof wf.trigger === 'string' ? wf.trigger : `${wf.trigger?.type || 'Unknown'} on ${wf.trigger?.model || 'System'}`}
                      </div>
                      <div>→</div>
                      <div className="flex gap-2 flex-wrap">
                        {Array.isArray(wf.actions) ? wf.actions.map((act: any, i: number) => (
                          <div key={i} className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">
                            Action: {typeof act === 'string' ? act : act?.type || 'Unknown'}
                          </div>
                        )) : (
                          <div className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">Action: {wf.actions}</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-white/50">No workflows defined.</div>
            )}
          </TabsContent>

          <TabsContent value="preview" className="p-4 bg-black/50 border border-white/10 rounded-2xl">
            <div className="w-full bg-black rounded-xl border border-white/10 min-h-[600px] overflow-hidden flex flex-col">
              <div className="bg-white/5 border-b border-white/10 p-3 flex gap-2 items-center">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="bg-white/5 px-4 py-1 text-xs text-white/50 rounded-full mx-auto font-mono">
                  flowstate.ai/preview/{projectId}
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-black relative">
                {metadata?.frontend?.pages ? (
                  <AppPreview metadata={metadata} projectId={projectId as string} />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white/50">
                    No frontend pages defined.
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
