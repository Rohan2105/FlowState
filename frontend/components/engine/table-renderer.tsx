import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export const TableRenderer = ({ props, data, projectId, onRefresh, onNavigateToCreate, onNavigateToEdit }: { props: any, data: any[], projectId?: string, onRefresh?: () => void, onNavigateToCreate?: () => void, onNavigateToEdit?: (id: string) => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  const modelName = props.model || props.source || 'Item';

  const handleDelete = async (id: string) => {
    if (!projectId || !modelName) return;
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    setDeletingId(id);
    try {
      const res = await fetch(`http://localhost:4000/api/dynamic/${projectId}/${modelName}/${id}`, {
        method: 'DELETE'
      });
      if (res.ok && onRefresh) {
        onRefresh();
      } else {
        alert('Failed to delete item');
      }
    } catch (e) {
      console.error(e);
      alert('Error deleting item');
    } finally {
      setDeletingId(null);
    }
  };
  
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border border-white/10 rounded-xl bg-white/5 text-center w-full">
        <h3 className="text-xl font-semibold text-white mb-2">No {modelName} items yet.</h3>
        <p className="text-white/50 mb-6">Create your first {modelName} to get started.</p>
        <button 
          onClick={onNavigateToCreate}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          <Plus className="w-4 h-4" /> Create First Item
        </button>
      </div>
    );
  }
  
  const filteredData = data.filter((row: any) => 
    Object.values(row).some((val: any) => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="rounded-xl border border-white/20 bg-black/40 overflow-hidden shadow-2xl w-full">
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <h3 className="font-semibold text-lg text-white">{props.title || `${modelName} Dashboard`}</h3>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-black/50 border border-white/20 rounded-md text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
          <button 
            onClick={onNavigateToCreate}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md transition-colors"
          >
            <Plus className="w-4 h-4" /> Create Item
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-white">
          <thead className="text-xs uppercase bg-white/5 text-white/60">
            <tr>
              {props.columns?.map((col: string) => (
                <th key={col} className="px-6 py-4 font-medium tracking-wider">{col}</th>
              ))}
              {(!props.columns || props.columns.length === 0) && (
                <th className="px-6 py-4 font-medium tracking-wider">ID</th>
              )}
              <th className="px-6 py-4 font-medium tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredData.map((row, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                {props.columns?.map((col: string) => (
                  <td key={col} className="px-6 py-4 whitespace-nowrap">{String(row[col])}</td>
                ))}
                {(!props.columns || props.columns.length === 0) && (
                  <td className="px-6 py-4 whitespace-nowrap">{String(row.id || 'N/A')}</td>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex justify-end gap-3">
                    <button 
                      onClick={() => onNavigateToEdit && onNavigateToEdit(String(row.id))}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(String(row.id))}
                      disabled={deletingId === String(row.id)}
                      className="text-red-400 hover:text-red-300 disabled:opacity-50"
                    >
                      {deletingId === String(row.id) ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={(props.columns?.length || 1) + 1} className="px-6 py-8 text-center text-white/50">
                  No results found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="p-3 border-t border-white/10 bg-white/5 flex justify-between items-center text-xs text-white/50">
        <div>Showing {filteredData.length} entries</div>
        <div className="flex gap-1">
          <button className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50" disabled><ChevronLeft className="w-4 h-4" /></button>
          <button className="p-1 rounded bg-white/5 hover:bg-white/10 disabled:opacity-50" disabled><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
};
