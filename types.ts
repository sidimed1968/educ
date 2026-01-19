
export enum OptionId {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D'
}

export interface Question {
  id: string;
  text: string;
  options: {
    [key in OptionId]: string;
  };
  correctOption: OptionId;
}

export interface Vote {
  studentId: string;
  option: OptionId;
  timestamp: number;
}

export interface PollState {
  activeQuestion: Question | null;
  votes: Vote[];
  isRevealed: boolean;
  status: 'IDLE' | 'ACTIVE' | 'FINISHED';
}

export type MessageType = 'POLL_UPDATE' | 'VOTE_SUBMITTED' | 'RESET';

export interface SyncMessage {
  type: MessageType;
  payload: any;
}
