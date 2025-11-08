// Логика синхронизации локального рекорда в облако (черновик)

import Storage from '../services/storage';
import Firebase from '../services/firebase';

const LOCAL_TOP_KEY = 'local_top_scores';

export async function saveLocalRecord(gameId: string, score: number) {
  const current = (await Storage.get<number>(`${LOCAL_TOP_KEY}:${gameId}`, 0)) || 0;
  if (score > current) {
    await Storage.set(`${LOCAL_TOP_KEY}:${gameId}`, score);
    return true;
  }
  return false;
}

export async function syncRecordToCloud(gameId: string, userId: string, nickname: string) {
  const score = await Storage.get<number>(`${LOCAL_TOP_KEY}:${gameId}`, 0);
  if (score && userId) {
    await Firebase.submitScore(gameId, userId, nickname || 'Anonymous', score);
  }
}