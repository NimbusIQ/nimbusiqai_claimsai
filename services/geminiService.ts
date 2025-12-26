
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private get ai(): GoogleGenAI {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Validation Layer: Cross-checks Xactimate data against local IRC/TX-DOI codes.
   */
  async validateXactimate(xmlData: string, zipCode: string): Promise<any> {
    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Validate the following Xactimate estimate data for ZIP ${zipCode} against current IRC (International Residential Code) and local Texas building standards (McKinney/Collin County). 
      
      BUILDING CODE CONTEXT:
      - Wind Speed: 115mph (IRC R301.2.1.1)
      - Shingle Weight: Min 240 lb/sq (IRC R905.2.4)
      - Drip Edge: Required at eaves and rakes (IRC R905.2.8.5)
      - Ventilation: 1:150 ratio (IRC R806.2)
      - Fire Rating: Class A recommended for TX.
      - Fasteners: Min 4 nails per shingle (IRC R905.2.5)

      TASK: Identify missing line items or insufficient quantities. Flag discrepancies and suggest necessary code upgrades.
      Data: ${xmlData}`,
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
                  codeRef: { type: Type.STRING, description: "The specific IRC or local code section." },
                  issue: { type: Type.STRING, description: "Description of the omission or error." },
                  severity: { type: Type.STRING, enum: ["CRITICAL", "WARNING", "UPGRADE"] },
                  suggestion: { type: Type.STRING, description: "The specific fix or addition required." },
                  estimatedImpact: { type: Type.NUMBER, description: "Estimated dollar value impact of this correction." }
                },
                required: ["codeRef", "issue", "severity", "suggestion"]
              }
            },
            complianceScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            status: { type: Type.STRING }
          },
          required: ["discrepancies", "complianceScore", "summary"]
        }
      }
    });
    
    try {
      return JSON.parse(response.text || "{}");
    } catch (e) {
      return { status: "Error parsing validation result", discrepancies: [] };
    }
  }

  async analyzeDocument(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No analysis available.";
  }
}
