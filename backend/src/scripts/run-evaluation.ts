import * as dotenv from 'dotenv';
dotenv.config();

import { AiService } from '../ai/ai.service';
import * as fs from 'fs';
import * as path from 'path';

// Mock dependencies
const mockCacheManager = {
  get: async (key: string) => null, // Never return cached for eval
  set: async (key: string, value: any, ttl: number) => {},
  del: async (key: string) => {}
};

const mockMetadataService = {
  processAndStore: async (projectId: string, payload: any) => {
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
  "Make an app.", // Vague
  "Build a system that handles data.", // Vague
  "Create an app with a button that does something.", // Vague
  "I want an e-commerce store but without any products or users, just a blank screen.", // Conflicting/weird
  "Build a chat app where users can't send messages.", // Conflicting
  "Create a highly secure banking app.", // Underspecified but high stakes
  "I need a database of 100 tables with 50 columns each.", // Extreme scale
  "Build an app that predicts the future.", // Impossible/vague
  "Make a clone of Facebook but text-only and no users.", // Conflicting
  "Create a portal for admins." // Underspecified
];

async function runEvaluation() {
  console.log('Running Evaluation using Mocked Context...');
  
  // Initialize AI service with mocked dependencies
  const aiService = new AiService(mockCacheManager as any, mockMetadataService as any);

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
    } catch (error: any) {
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
    if (!success) console.log(`-> Error: ${errorMsg}`);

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

  // Calculate Metrics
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
