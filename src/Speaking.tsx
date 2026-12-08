import type { Book, Settings } from './shared';
import type { SpeakingApi } from './speaking-shared';

type Props = {
  api: SpeakingApi;
  active: boolean;
  books: Book[];
  settings: Settings | null;
  onOpenSettings: () => void;
  onNotice: (msg: string) => void;
  onStudyChanged: () => void;
};

export default function Speaking(_props: Props) {
  return null;
}
