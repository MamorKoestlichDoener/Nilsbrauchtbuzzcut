import { sql, ensureSchema } from '../../lib/db.js';
import { requireAdmin } from '../../lib/auth.js';
const names=['Felix','Tom','Harald','Gudrun','Maximilian','Laura','Martin','Sabine','Michael','Anna','Stefan','Claudia','Jonas','Petra','Lukas','Monika','Paul','Katrin','Andreas','Julia'];
export default async function handler(req,res) {
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).end();}
  if(!requireAdmin(req,res))return;
  try{await ensureSchema();const used=await sql`SELECT name FROM votes`;const usedNames=new Set(used.map(x=>x.name.toLowerCase()));const available=names.filter(n=>!usedNames.has(n.toLowerCase()));const pool=available.length?available:names;const name=pool[Math.floor(Math.random()*pool.length)];await sql`INSERT INTO votes(name,vote,reason) VALUES(${name},'Ja','Vom Dev hinzugefügte Ja-Bewertung.')`;return res.status(201).json({ok:true,name});}
  catch(e){console.error(e);return res.status(500).json({error:'Bewertung konnte nicht hinzugefügt werden.'});}
}
