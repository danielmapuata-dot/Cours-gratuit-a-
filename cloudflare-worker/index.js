export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || '*';
    const corsOrigin = allowed === '*' || origin === allowed ? (allowed === '*' ? '*' : origin) : 'null';
    const headers = {
      'Access-Control-Allow-Origin': corsOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return Response.json({ error: 'Méthode non autorisée.' }, { status: 405, headers });
    if (corsOrigin === 'null') return Response.json({ error: 'Origine non autorisée.' }, { status: 403, headers });
    if (!env.GEMINI_API_KEY) return Response.json({ error: 'Clé Gemini non configurée sur le serveur.' }, { status: 503, headers });
    try {
      const body = await request.json();
      const message = String(body.message || '').trim();
      if (!message || message.length > 6000) return Response.json({ error: 'Question vide ou trop longue (maximum 6000 caractères).' }, { status: 400, headers });
      const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: 'Tu es l’assistant pédagogique de Cours Gratuit. Réponds avec précision, dans la langue de la question. Explique progressivement et signale clairement toute incertitude.' }] },
          contents: [{ role: 'user', parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1200 }
        })
      });
      const data = await upstream.json();
      if (!upstream.ok) return Response.json({ error: data.error?.message || 'Erreur du service Gemini.' }, { status: 502, headers });
      const reply = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || 'Je n’ai pas pu générer de réponse.';
      return Response.json({ reply }, { headers });
    } catch (error) {
      return Response.json({ error: 'Requête invalide ou erreur serveur.' }, { status: 400, headers });
    }
  }
};
