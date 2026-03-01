export default function handler(req, res) {
  const { key } = req.query;

  const VALID_KEYS = ["ABC123", "BANANA999"];

  if (!key || !VALID_KEYS.includes(key)) {
    return res.status(403).send("Invalid Key");
  }

  res.setHeader("Content-Type", "text/plain");
  res.send(`
      print("Key válida!")
      print("Banana Cat Hub carregado")
  `);
}
