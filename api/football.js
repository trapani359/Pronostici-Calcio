export default async function handler(req, res) {
  const API_KEY = process.env.API_FOOTBALL_KEY;

  if (!API_KEY) {
    return res.status(500).json({
      error: "API_FOOTBALL_KEY non configurata su Vercel"
    });
  }

  const allowedEndpoints = [
    "fixtures",
    "standings",
    "teams",
    "teamstats",
    "predictions",
    "leagues"
  ];

  const endpoint = req.query.endpoint || "fixtures";

  if (!allowedEndpoints.includes(endpoint)) {
    return res.status(400).json({
      error: "Endpoint non autorizzato"
    });
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(req.query)) {
    if (key !== "endpoint" && value !== undefined) {
      params.set(key, String(value));
    }
  }

  const url =
    `https://v3.football.api-sports.io/${endpoint}` +
    (params.toString() ? `?${params.toString()}` : "");

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-apisports-key": API_KEY
      }
    });

    const data = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Errore nella connessione con API-Football"
    });
  }
}
