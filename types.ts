
export interface CinematicTerm {
  label: string;
  value: string;
  explanation: string;
}

export interface PromptState {
  characterRefs: number[];
  scenarioRefs: number[];
  watchRefs: number[];
  phoneRefs: number[];
  carRefs: number[];
  clothingRefs: number[];
  mood: string;
  watchModel: string;
  phoneModel: string;
  carModel: string;
  clothingModel: string;
  physiognomy: string;
  scenarioDesc: string;
  sceneTime: string;
  shotType: string;
  cameraAngle: string;
  cameraMovement: string;
  transition: string;
  aspectRatio: '16:9' | '9:16';
  story: string;
  skipReferences: boolean;
}

export enum SectionType {
  CHARACTER = 'Personagem',
  SCENARIO = 'Cenário',
  CINEMATOGRAPHY = 'Cinematografia',
}
