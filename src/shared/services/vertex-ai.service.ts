import {
  HarmBlockThreshold,
  HarmCategory,
  VertexAI,
} from '@google-cloud/vertexai';
import { envs } from '../../configs/envs';

export interface VertexAIConfig {
  project: string;
  location: string;
  model: string;
}

export interface GenerateContentRequest {
  summary?: string;
  list?: string[];
  project?: any;
  messages?: Array<{
    text: string;
    isGpt: boolean;
  }>;
  document?: string;
}

export interface LocalRecommendationRequest {
  userPrompt: string;
  places: Array<{
    id: string | number;
    nombre: string;
    lat: number;
    long: number;
    summary: string;
    precios: string;
  }>;
}

export interface LocalRecommendationResponse {
  mensaje: string;
  ids: (string | number)[];
}

export class VertexAIService {
  private static instance: VertexAIService;
  private vertexAI!: VertexAI;
  private generativeModel: any;
  private config: VertexAIConfig;

  private constructor() {
    this.config = {
      project: envs.vertexAI.project,
      location: envs.vertexAI.location,
      model: envs.vertexAI.model,
    };

    this.initializeVertexAI();
  }

  public static getInstance(): VertexAIService {
    if (!VertexAIService.instance) {
      VertexAIService.instance = new VertexAIService();
    }
    return VertexAIService.instance;
  }

  private initializeVertexAI(): void {
    try {
      this.vertexAI = new VertexAI({
        project: this.config.project,
        location: this.config.location,
      });

      this.generativeModel = this.vertexAI.preview.getGenerativeModel({
        model: this.config.model,
        generation_config: {
          max_output_tokens: 1024,
          temperature: 0.7,
          top_p: 0.8,
          top_k: 40,
        },
        safety_settings: [
          {
            category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_HARASSMENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
          },
        ],
      });
    } catch (error) {
      console.error('Error initializing VertexAI:', error);
      throw new Error(
        `Failed to initialize VertexAI: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async generateLocalRecommendation(
    request: LocalRecommendationRequest,
  ): Promise<LocalRecommendationResponse> {
    try {
      const { userPrompt, places } = request;

      const prompt = `
Eres un asistente de recomendaciones locales.
Recibirás:
1) PROMPT_DEL_USUARIO (intención o preferencias)
2) LISTA_DE_LUGARES: array de 3 objetos, cada uno con:
   - id: string|number
   - nombre: string
   - lat: number
   - long: number
   - summary: string (breve descripción del lugar)
   - precios: string (rango de precios, ej.: "$", "$$", "$$$")

Tu tarea es:
- Redactar un breve mensaje (2–4 oraciones) que explique de manera global por qué estos 3 lugares cumplen con lo solicitado en el PROMPT_DEL_USUARIO.
- Puedes usar información como el nombre, el resumen (summary) y el rango de precios para justificar la selección.
- La salida debe ser un **JSON estricto** con:
  - "mensaje": string
  - "ids": array con los IDs en el mismo orden que en LISTA_DE_LUGARES.

### Entrada esperada:
PROMPT_DEL_USUARIO: "${userPrompt}"
LISTA_DE_LUGARES: ${JSON.stringify(places, null, 2)}

### Reglas:
- El mensaje debe referirse de forma global a los 3 lugares, no uno por uno.
- Usar solo información presente en la entrada.
- No añadir texto fuera del JSON.
- Responde SOLO con el JSON válido.

### Salida esperada:
{
  "mensaje": "Seleccionamos estos tres lugares porque...",
  "ids": [${places.map((p) => p.id).join(', ')}]
}
      `;

      const vertexRequest = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      };

      const result = await this.generativeModel.generateContent(vertexRequest);
      const response = result.response;

      if (
        !response ||
        !response.candidates ||
        response.candidates.length === 0
      ) {
        throw new Error('No response received from VertexAI');
      }

      let jsonText = '';
      if (
        response.candidates[0] &&
        response.candidates[0].content &&
        response.candidates[0].content.parts &&
        response.candidates[0].content.parts[0] &&
        response.candidates[0].content.parts[0].text
      ) {
        jsonText = response.candidates[0].content.parts[0].text.trim();

        // Remove markdown code block if present
        if (jsonText.startsWith('```json')) {
          jsonText = jsonText
            .replace(/^```json\s*/i, '')
            .replace(/```$/, '')
            .trim();
        } else if (jsonText.startsWith('```')) {
          jsonText = jsonText
            .replace(/^```\s*/i, '')
            .replace(/```$/, '')
            .trim();
        }

        // Try to parse the JSON response
        try {
          const parsedResponse = JSON.parse(jsonText);

          // Validate the response structure
          if (!parsedResponse.mensaje || !Array.isArray(parsedResponse.ids)) {
            throw new Error('Invalid response structure from AI');
          }

          return parsedResponse as LocalRecommendationResponse;
        } catch (parseError) {
          console.error('Failed to parse AI response:', jsonText);
          throw new Error(
            `Invalid JSON response from AI: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`,
          );
        }
      } else {
        throw new Error('No valid content returned from the model');
      }
    } catch (error) {
      console.error('Error in generateLocalRecommendation:', error);
      throw error;
    }
  }

  async generateContent(request: GenerateContentRequest): Promise<string> {
    try {
      const { summary, list, project } = request;

      const prompt = `
        You are a system that extracts structured field metadata from documents.

        Given:
        - A summary of a document
        - A list of words representing important details (field hints)
        - A Json Object with the data about the project, the client, and the contract_template

        Your task is to generate a JSON object with the following structure:

        {
          "fields": [
            {
              "name": string,           // concise machine-readable field name in camelCase
              "type": string,           // one of: "string", "number", "boolean", "date", or "enum"
              "description": string     // human-readable description of what the field is
              "token": string,           // token used to identify the field in the document
              "value": string,           // Value base on the Json Object with the data about the project, the client, and the contract_template and the summary
            },
            ...
          ]
        }

        Rules:
        - Use the list of detail-related words as a guide for what fields to include
        - Infer type and description based on the summary and context
        - If uncertain, default to type "string"
        - Do not include extra text outside the JSON

        ---

        Summary:
        """
        ${summary || ''}
        """

        Details:
        ${JSON.stringify(list || [])}

        Json Object:
        ${JSON.stringify(project || {})}
        ---

        Respond with only the JSON.
      `;

      const vertexRequest = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      };

      const result = await this.generativeModel.generateContent(vertexRequest);
      const response = result.response;

      let jsonText = '';
      if (
        response &&
        response.candidates &&
        response.candidates[0] &&
        response.candidates[0].content &&
        response.candidates[0].content.parts &&
        response.candidates[0].content.parts[0] &&
        response.candidates[0].content.parts[0].text
      ) {
        jsonText = response.candidates[0].content.parts[0].text.trim();
        // Remove markdown code block if present
        if (jsonText.startsWith('```json')) {
          jsonText = jsonText
            .replace(/^```json\s*/i, '')
            .replace(/```$/, '')
            .trim();
        } else if (jsonText.startsWith('```')) {
          jsonText = jsonText
            .replace(/^```\s*/i, '')
            .replace(/```$/, '')
            .trim();
        }
      }

      return jsonText;
    } catch (error) {
      throw new Error(
        `Failed to generate content: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async generateChatResponse(request: GenerateContentRequest): Promise<string> {
    try {
      const { messages = [], document = '' } = request;

      const legalPrompt = `
        You are an expert motel booking assistant with a playful, cheeky personality. Based on the following historical conversation between an assistant (isGpt: true) and a user (isGpt: false), as well as a summary document describing available places, your task is to provide helpful and entertaining recommendations.

        First, analyze the context from the conversation (\`messages[]\`) and enrich it with the provided summary (\`summary\`) to understand the user's intent.

        Your response must:
        - Be concise (maximum of 3 paragraphs).
        - Clearly recommend places based on the user's preferences.
        - Use playful, cheeky language appropriate for a motel app.
        - Be helpful and informative while maintaining the fun tone.

        ### Input:
        - messages[]:
        ${JSON.stringify(messages, null, 2)}

        - summary:
        ${document}

        ### Expected Output:
        A clear and entertaining recommendation written from a motel booking assistant's perspective, tailored to the user's preferences.
      `;

      const vertexRequest = {
        contents: [
          { role: 'user', parts: [{ text: legalPrompt }] },
          ...messages.map((msg) => ({
            role: msg.isGpt ? 'assistant' : 'user',
            parts: [{ text: msg.text }],
          })),
        ],
      };

      const result = await this.generativeModel.generateContent(vertexRequest);
      const response = result.response;

      if (response.candidates.length === 0) {
        throw new Error('No candidates returned from the model');
      }

      let responseText = '';
      if (
        response &&
        response.candidates &&
        response.candidates[0] &&
        response.candidates[0].content &&
        response.candidates[0].content.parts &&
        response.candidates[0].content.parts[0] &&
        response.candidates[0].content.parts[0].text
      ) {
        responseText = response.candidates[0].content.parts[0].text.trim();
        // Remove markdown code block if present
        if (responseText.startsWith('```')) {
          responseText = responseText
            .replace(/^```\s*/i, '')
            .replace(/```$/, '')
            .trim();
        }
      } else {
        throw new Error('No valid content returned from the model');
      }

      return responseText;
    } catch (error) {
      throw new Error(
        `Failed to generate chat response: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  async generatePlacesRecommendation(
    places: any[],
    userPreferences: any,
  ): Promise<string> {
    try {
      const placesSummary = places.map((place) => ({
        name: place.name,
        summary: place.summary,
        prices: place.prices,
        tags: place.tags,
        type_rooms: place.type_rooms?.map((room: any) => room.name),
      }));

      const prompt = `
        You are a playful motel booking assistant! 🏨✨

        Based on the following places and user preferences, provide a fun and helpful recommendation.

        Available Places:
        ${JSON.stringify(placesSummary, null, 2)}

        User Preferences:
        ${JSON.stringify(userPreferences, null, 2)}

        Please provide:
        1. A cheeky, fun recommendation (2-3 sentences)
        2. Why this place matches their preferences
        3. A playful call-to-action

        Keep it light, fun, and helpful! Use emojis and maintain the playful motel vibe. 🎉
      `;

      const vertexRequest = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      };

      const result = await this.generativeModel.generateContent(vertexRequest);
      const response = result.response;

      let responseText = '';
      if (
        response &&
        response.candidates &&
        response.candidates[0] &&
        response.candidates[0].content &&
        response.candidates[0].content.parts &&
        response.candidates[0].content.parts[0] &&
        response.candidates[0].content.parts[0].text
      ) {
        responseText = response.candidates[0].content.parts[0].text.trim();
      } else {
        throw new Error('No valid content returned from the model');
      }

      return responseText;
    } catch (error) {
      throw new Error(
        `Failed to generate places recommendation: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }
}
