const API_BASE = 'http://localhost:4000/api';

export const getAppSchema = async (appId: string) => {
  // In a real implementation, you'd fetch the saved schema from the backend
  // For demo purposes, we will mock a returned schema
  return {
    appName: "InventoryTracker",
    frontend: {
      pages: {
        "home": {
          components: [
            { type: "header", props: { title: "Inventory Tracker Dashboard" }, id: "header-1" },
            { type: "table", props: { source: "InventoryItem", columns: ["name", "quantity", "sku"] }, id: "inventory-table" }
          ]
        }
      }
    }
  };
};

export const fetchDynamicData = async (projectId: string, model: string) => {
  try {
    const res = await fetch(`${API_BASE}/dynamic/${projectId}/${model}`, { cache: 'no-store' });
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(`Failed to fetch data for ${model}`, error);
    return [];
  }
};
