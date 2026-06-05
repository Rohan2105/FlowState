"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const ai_service_1 = require("../ai/ai.service");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const mockCacheManager = {
    get: async (key) => null,
    set: async (key, value, ttl) => { },
    del: async (key) => { }
};
const mockMetadataService = {
    processAndStore: async (projectId, payload) => {
        return { id: projectId, ...payload };
    }
};
const REAL_PROMPTS = [
    "Build a CRM with login, contacts, dashboard, role-based access, and premium plan with payments. Admins can see analytics.",
    "Create an inventory management system with warehouses, items, stock levels, suppliers, and low-stock email alerts.",
    "Build a task management tool like Trello with boards, lists, cards, assignees, due dates, and comments.",
    "Develop a real estate listing platform where agents can post properties, users can search and filter by price/location, and save favorites.",
    "Create a patient portal for a clinic where patients can book appointments, view medical records, and message doctors securely.",
    "Build an e-commerce platform for digital products with user accounts, cart, checkout, order history, and product reviews.",
    "Develop a learning management system (LMS) with courses, lessons, quizzes, student progress tracking, and teacher dashboards.",
    "Create an event ticketing system where organizers can create events, users can buy tickets, and there's a QR code scanner workflow for entry.",
    "Build a restaurant management system with table reservations, menu management, order tracking, and staff shifts.",
    "Develop a fitness tracking app where users log workouts, set goals, view progress charts, and follow meal plans."
];
const EDGE_CASES = [
    "Make an app.",
    "Build a system that handles data.",
    "Create an app with a button that does something.",
    "I want an e-commerce store but without any products or users, just a blank screen.",
    "Build a chat app where users can't send messages.",
    "Create a highly secure banking app.",
    "I need a database of 100 tables with 50 columns each.",
    "Build an app that predicts the future.",
    "Make a clone of Facebook but text-only and no users.",
    "Create a portal for admins."
];
async function runEvaluation() {
    console.log('Running Evaluation using Mocked Context...');
    const aiService = new ai_service_1.AiService(mockCacheManager, mockMetadataService);
    const results = [];
    const prompts = [...REAL_PROMPTS.map(p => ({ text: p, type: 'real' })), ...EDGE_CASES.map(p => ({ text: p, type: 'edge' }))];
    for (let i = 0; i < prompts.length; i++) {
        const prompt = prompts[i];
        console.log(`\n[${i + 1}/${prompts.length}] Evaluating (${prompt.type}): "${prompt.text}"`);
        const startTime = Date.now();
        let success = false;
        let errorMsg = null;
        let isVague = false;
        let retries = 0;
        try {
            const result = await aiService.generateAppSchema(prompt.text);
            if (result && result.metrics) {
                retries = result.metrics.retries;
            }
            success = true;
        }
        catch (error) {
            errorMsg = error.message;
            if (error.message.includes('too vague')) {
                isVague = true;
                if (prompt.type === 'edge') {
                    success = true;
                }
            }
        }
        const latencyMs = Date.now() - startTime;
        console.log(`-> Success: ${success}, Vague: ${isVague}, Latency: ${latencyMs}ms, Retries: ${retries}`);
        if (!success)
            console.log(`-> Error: ${errorMsg}`);
        results.push({
            prompt: prompt.text,
            type: prompt.type,
            success,
            isVague,
            retries,
            latencyMs,
            errorMsg: errorMsg || ''
        });
    }
    const total = results.length;
    const successful = results.filter(r => r.success).length;
    const avgLatency = results.reduce((acc, curr) => acc + curr.latencyMs, 0) / total;
    const avgRetries = results.filter(r => r.success).reduce((acc, curr) => acc + curr.retries, 0) / (successful || 1);
    const report = `# Evaluation Report
- Total Prompts: ${total}
- Success Rate: ${((successful / total) * 100).toFixed(2)}%
- Avg Latency: ${avgLatency.toFixed(2)}ms
- Avg Retries (Successful runs): ${avgRetries.toFixed(2)}

## Detailed Results
${results.map(r => `- **[${r.type.toUpperCase()}]** ${r.prompt}
  - Success: ${r.success} ${r.isVague ? '(Flagged as Vague)' : ''}
  - Retries: ${r.retries}
  - Latency: ${r.latencyMs}ms
  - Error: ${r.errorMsg}`).join('\n')}
  `;
    const reportPath = path.join(__dirname, '..', '..', 'evaluation-report.md');
    fs.writeFileSync(reportPath, report);
    console.log(`\nReport written to ${reportPath}`);
}
runEvaluation().catch(console.error);
//# sourceMappingURL=run-evaluation.js.map