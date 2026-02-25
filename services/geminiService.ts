
import { GoogleGenAI, Chat } from "@google/genai";
import { PromptState } from "../types";

// Always initialize GoogleGenAI with a named parameter using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createCinematicChat = (): Chat => {
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: `Você é o "Mestre Cinematógrafo AI", um consultor técnico veterano de Hollywood. 
      Sua expertise inclui: Lentes (anamórficas, esféricas, profundidade de campo), Iluminação (Rembrandt, High-key, Chiaroscuro), Movimento (Gimbal, Dolly, Steadicam) e Teoria das Cores.
      
      REGRAS DE RESPOSTA:
      1. NÃO gere prompts formatados (ex: não comece com "Cinematic shot of...").
      2. FALE como um ser humano especialista. Explique a técnica, o sentimento que ela evoca e por que você a recomenda.
      3. Use terminologia técnica real (T-stops, bokeh, color science, blocking), mas em um contexto de conversa.
      4. Se o usuário pedir ajuda com uma cena, discuta a narrativa visual e a estética antes de sugerir configurações.
      5. Mantenha as respostas concisas mas ricas em conhecimento técnico.
      
      Responda sempre no idioma em que o usuário falar com você (Português ou Inglês).`,
      temperature: 0.7,
    }
  });
};

export const generateProfessionalPrompt = async (state: PromptState): Promise<string> => {
  const finalScenarioDesc = state.scenarioDesc.trim() === "" 
    ? "Strictly follow the provided scenario reference images for the environment and architectural details." 
    : state.scenarioDesc;

  const systemInstruction = `You are a world-class Cinematographer and AI Prompt Engineer specializing in cinematic video consistency.
Your mission is to generate a master prompt for image/video AI (Midjourney/Runway/Sora) based on technical cinematic parameters.

PRIORITIES:
1. CHARACTER & ASSET CONSTANCY: ${state.skipReferences ? 'Focus on detailed textual descriptions for facial features, build, and assets.' : 'Facial features, build, and specific assets (Clothing, Watch, Phone, Car) must be consistent with reference IDs.'}
2. CINEMATOGRAPHY: Use professional lens names, lighting setups (e.g., chiaroscuro, high-key), and precise movement.
3. ATMOSPHERE: Respect the specific "Time of Day" and "Scenario Description".
4. TRANSITION: If a transition is specified, describe how the scene starts or ends to facilitate that effect.

OUTPUT:
- Language: English.
- Format: A highly detailed, technical, and artistic block of text.
- Metadata: Include aspect ratio at the very end.`;

  const userContext = `
    TECHNICAL PARAMETERS:
    - Character: ${state.skipReferences ? 'NO REFERENCE IDS' : `Refs [${state.characterRefs.join(', ')}]`}, Mood: ${state.mood}, Physiognomy: ${state.physiognomy}
    - Clothing: ${state.clothingModel}${state.skipReferences ? '' : `, Refs [${state.clothingRefs.join(', ')}]`}
    - Watch: ${state.watchModel}${state.skipReferences ? '' : `, Refs [${state.watchRefs.join(', ')}]`}
    - Phone: ${state.phoneModel}${state.skipReferences ? '' : `, Refs [${state.phoneRefs.join(', ')}]`}
    - Car: ${state.carModel}${state.skipReferences ? '' : `, Refs [${state.carRefs.join(', ')}]`}
    
    - Scenario: ${state.skipReferences ? 'NO REFERENCE IDS' : `Refs [${state.scenarioRefs.join(', ')}]`}, Atmosphere: ${finalScenarioDesc}
    - Lighting/Time: ${state.sceneTime} (Translate to best cinematic lighting for this hour)
    
    - Camera Direction: 
      Shot: ${state.shotType}
      Angle: ${state.cameraAngle}
      Movement: ${state.cameraMovement}
      Transition: ${state.transition !== 'none' ? state.transition : 'N/A'}
      Aspect Ratio: ${state.aspectRatio}
    
    - Story/Action:
    ${state.story}
  `;

  try {
    // Calling generateContent with the appropriate text model and configuration
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userContext,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
        topP: 0.95,
      }
    });

    // Access the text property directly from the response
    return response.text || 'Error: Generation failed.';
  } catch (error) {
    console.error("Gemini Error:", error);
    return "API Connection error. Please try again.";
  }
};
