// المحاكيات التفاعلية لدروس العلوم – الصف الأول المتوسط (تعمل دون إنترنت)
import { SIMS as S9 } from './sims9.js';
import { SIMS_A } from './sims7a.js';
import { SIMS_B } from './sims7b.js';
import { SIMS_C } from './sims7c.js';
export const SIMS = { ...S9, ...SIMS_A, ...SIMS_B, ...SIMS_C };
