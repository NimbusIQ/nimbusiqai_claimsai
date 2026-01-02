
import { GoogleGenAI, Type, FunctionDeclaration, GenerateContentResponse } from "@google/genai";

/**
 * Texas Building Code Database (McKinney, Collin County)
 */
export const TEXAS_BUILDING_CODES = {
  roofing: {
    windSpeed: { mckinney: 115, requirement: "115 mph wind speed design", code: "IRC R301.2.1.1" },
    asphaltShingles: { minWeight: 240, requirement: "Min 240 lb/sq asphalt shingles", code: "IRC R905.2.4" },
    dripEdge: { requirement: "Drip edge required at eaves and rakes", code: "IRC R905.2.8.5" },
    underlayment: { requirement: "ASTM D226 Type I or II", code: "IRC R905.2.3" },
    ventilation: { minRatio: "1:150", requirement: "1 sq ft vent per 150 sq ft attic", code: "IRC R806.2" },
    fasteners: { requirement: "Min 4 nails per shingle, 1.25\" length", code: "IRC R905.2.5" }
  }
};

// Tool Definitions
const getPhotosTool: FunctionDeclaration = {
  name: "get_recent_companycam_photos",
  parameters: {
    type: Type.OBJECT,
    description: "Fetch the latest photos from a CompanyCam project by address or ID.",
    properties: {
      project_address: { type: Type.STRING, description: "Home address or partial match" },
      limit: { type: Type.NUMBER, description: "Max photos to return (default 10)" }
    },
    required: ["project_address"],
  },
};

const analyzeEstimateTool: FunctionDeclaration = {
  name: "analyze_estimate_csv",
  parameters: {
    type: Type.OBJECT,
    description: "Parse and compare original vs revised roofing estimates from CSV data.",
    properties: {
      csv_content: { type: Type.STRING, description: "Raw CSV text of estimates" }
    },
    required: ["csv_content"],
  },
};

const saveToFirestoreTool: FunctionDeclaration = {
  name: "save_to_firestore",
  parameters: {
    type: Type.OBJECT,
    description: "Persist Gemini analysis + photo metadata to Firestore.",
    properties: {
      photo_id: { type: Type.STRING },
      analysis_json: { type: Type.OBJECT, properties: { summary: { type: Type.STRING } }, required: ["summary"] }
    },
    required: ["photo_id", "analysis_json"],
  },
};

export class GeminiService {
  private get ai(): GoogleGenAI {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Sovereign Agent Loop: Uses tools to execute roofing tasks.
   */
  async executeSovereignTask(userPrompt: string, onToolCall?: (fc: any) => void): Promise<string> {
    const chat = this.ai.chats.create({
      model: "gemini-3-pro-preview",
      config: {
        tools: [{ functionDeclarations: [getPhotosTool, analyzeEstimateTool, saveToFirestoreTool] }],
        systemInstruction: "You are the Nimbus IQ Boss Agent. You coordinate roofing compliance tasks using tools. If you need info, call a tool. Once you have tool results, summarize for the user."
      }
    });

    let response = await chat.sendMessage({ message: userPrompt });
    
    // Check for tool calls (simple 1-step iteration for demo)
    if (response.functionCalls && response.functionCalls.length > 0) {
      const toolResponses = [];
      for (const fc of response.functionCalls) {
        if (onToolCall) onToolCall(fc);
        
        // Mocking execution of tools
        let result = "ok";
        if (fc.name === "get_recent_companycam_photos") {
          result = JSON.stringify([{ id: "img_001", url: "https://example.com/roof.jpg", tags: ["damage", "mckinney"] }]);
        } else if (fc.name === "analyze_estimate_csv") {
          result = "Analysis: Missing 4 squares of shingles and drip edge.";
        }
        
        toolResponses.push({
          id: fc.id,
          name: fc.name,
          response: { result }
        });
      }

      // Feed results back (In standard generateContent, you'd send a history; here we simulate the final summary)
      const finalResponse = await chat.sendMessage({ 
        message: "Tool execution complete. Please finalize your response based on the data retrieved."
      });
      return finalResponse.text || "Task processed.";
    }

    return response.text || "No response.";
  }

  async validateXactimate(xmlData: string, zipCode: string): Promise<any> {
    const buildingCodeContext = JSON.stringify(TEXAS_BUILDING_CODES, null, 2);
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a Texas building code expert. Cross-check Xactimate for ZIP ${zipCode}.\nCODES:\n${buildingCodeContext}\nDATA:\n${xmlData}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            discrepancies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  codeRef: { type: Type.STRING },
                  issue: { type: Type.STRING },
                  severity: { type: Type.STRING, enum: ["CRITICAL", "WARNING", "UPGRADE"] },
                  suggestion: { type: Type.STRING },
                  estimatedImpact: { type: Type.NUMBER }
                },
                required: ["codeRef", "issue", "severity", "suggestion"]
              }
            },
            complianceScore: { type: Type.NUMBER },
            summary: { type: Type.STRING }
          },
          required: ["discrepancies", "complianceScore", "summary"]
        }
      }
    });
    
    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { status: "Error", discrepancies: [], complianceScore: 0, summary: "Failed to parse." };
    }
  }
}
