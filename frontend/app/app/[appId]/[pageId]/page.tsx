import { getAppSchema } from '@/lib/api-client';
import { DynamicRenderer } from '@/components/engine/dynamic-renderer';

export default async function DynamicAppPage({ params }: { params: { appId: string, pageId: string } }) {
  // Wait for params as required in newer Next.js versions
  const { appId, pageId } = await params;
  
  const schema = await getAppSchema(appId);
  const pageConfig = (schema.frontend.pages as any)[pageId];

  if (!pageConfig) {
    return <div className="text-white p-8">Page not found in schema.</div>;
  }

  return (
    <div className="min-h-screen">
      <nav className="bg-black/60 border-b border-white/10 p-4 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center text-white font-medium gap-2">
          <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500"></div>
          {schema.appName} <span className="text-white/40">/</span> {pageId}
        </div>
      </nav>
      <DynamicRenderer components={pageConfig.components} projectId={appId as string} />
    </div>
  );
}
