
import { CinematicTerm } from './types';

export const SHOT_TYPES: CinematicTerm[] = [
  { label: 'Extreme Close-Up', value: 'extreme close-up', explanation: 'Foca em detalhes minúsculos como olhos ou objetos para máxima intensidade.' },
  { label: 'Close-Up', value: 'close-up', explanation: 'Enquadra o rosto para destacar emoções e micro-expressões.' },
  { label: 'Medium Shot', value: 'medium shot', explanation: 'Cintura para cima. O padrão para diálogos e interação.' },
  { label: 'Cowboy Shot', value: 'medium long shot', explanation: 'Dos joelhos para cima. Estilo clássico de Western para mostrar armas/mãos.' },
  { label: 'Full Shot', value: 'full shot', explanation: 'Corpo inteiro. Foco na postura e relação com o cenário.' },
  { label: 'Long Shot', value: 'long shot', explanation: 'O personagem é pequeno no quadro, enfatizando a vastidão do ambiente.' },
  { label: 'Over-the-Shoulder', value: 'over-the-shoulder shot', explanation: 'Câmera atrás do ombro de um personagem focando no outro.' },
  { label: 'Point of View', value: 'POV', explanation: 'Vemos exatamente o que o personagem está vendo.' },
  { label: 'Master Shot', value: 'master shot', explanation: 'Cena ampla que captura toda a ação e todos os personagens de uma vez.' }
];

export const CAMERA_ANGLES: CinematicTerm[] = [
  { label: 'Low Angle', value: 'low angle', explanation: 'Câmera abaixo, olhando para cima. Dá poder e heroísmo.' },
  { label: 'Eye Level', value: 'eye level', explanation: 'Perspectiva neutra e direta, ao nível dos olhos.' },
  { label: 'High Angle', value: 'high angle', explanation: 'Câmera acima, olhando para baixo. Sugere vulnerabilidade.' },
  { label: 'Worm\'s Eye', value: 'worm\'s eye view', explanation: 'Ângulo extremamente baixo, rente ao chão.' },
  { label: 'Bird\'s Eye', value: 'bird\'s eye view', explanation: 'Vista aérea perpendicular ao chão. Estilo drone.' },
  { label: 'Dutch Angle', value: 'dutch angle', explanation: 'Câmera inclinada lateralmente para criar tensão ou desorientação.' },
  { label: 'Overhead', value: 'overhead shot', explanation: 'Diretamente acima do objeto, olhando para baixo.' }
];

export const CAMERA_MOVEMENTS: CinematicTerm[] = [
  { label: 'Static', value: 'static shot', explanation: 'Câmera imóvel. Foco total na composição e atuação.' },
  { label: 'Pan', value: 'pan', explanation: 'Giro horizontal da câmera (esquerda/direita).' },
  { label: 'Tilt', value: 'tilt', explanation: 'Giro vertical da câmera (cima/baixo).' },
  { label: 'Dolly In/Out', value: 'dolly in/out', explanation: 'A câmera se move fisicamente para frente ou para trás.' },
  { label: 'Tracking', value: 'tracking shot', explanation: 'A câmera segue o personagem lateralmente.' },
  { label: 'Handheld', value: 'handheld camera', explanation: 'Estilo "câmera na mão", instável e realista.' },
  { label: 'Steadicam', value: 'steadicam', explanation: 'Movimento fluido e estável seguindo o personagem.' },
  { label: 'Rack Focus', value: 'rack focus', explanation: 'Troca de foco entre dois objetos em profundidades diferentes.' },
  { label: 'Zoom In/Out', value: 'zoom', explanation: 'Aproximação óptica sem mover a câmera.' }
];

export const TRANSITIONS: CinematicTerm[] = [
  { label: 'None', value: 'none', explanation: 'Sem transição específica selecionada.' },
  { label: 'Match Cut', value: 'match cut', explanation: 'Corta para uma imagem visualmente similar (estilo Kubrick).' },
  { label: 'Whip Pan', value: 'whip pan', explanation: 'Movimento lateral ultra-rápido que cria um borrão para transição.' },
  { label: 'Jump Cut', value: 'jump cut', explanation: 'Corte brusco no tempo para criar urgência ou estranhamento.' },
  { label: 'Cross Dissolve', value: 'cross dissolve', explanation: 'Uma imagem desaparece enquanto a outra surge suavemente.' },
  { label: 'Fade to Black', value: 'fade to black', explanation: 'A cena escurece gradualmente até o preto total.' },
  { label: 'Smash Cut', value: 'smash cut', explanation: 'Transição abrupta de uma cena calma para uma barulhenta/intensa.' }
];

export const SCENE_TIMES: string[] = [
  '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '00:00'
];
