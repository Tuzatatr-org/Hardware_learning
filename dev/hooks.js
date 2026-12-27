// "sdk" va "sdk/db" importlarini mahalliy nusxalarga ulaydi
import { registerHooks } from 'node:module';

const local = { sdk: './sdk.js', 'sdk/db': './sdk-db.js' };
registerHooks({
  resolve: (name, ctx, next) => (local[name] ? { url: new URL(local[name], import.meta.url).href, shortCircuit: true } : next(name, ctx)),
});
