const pool = require("../config/db");

exports.getAlbumes = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM albumes");
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

exports.createAlbum = async (req, res) => {
  try {
    const { titulo, artista, genero, fecha_lanzamiento, cantidad_canciones } = req.body;

    if (!titulo || !artista) {
      return res.status(400).json({ error: "Titulo y artista son obligatorios" });
    }

    const [result] = await pool.query(
      "INSERT INTO albumes (titulo, artista, genero, fecha_lanzamiento, cantidad_canciones) VALUES (?, ?, ?, ?, ?)",
      [titulo, artista, genero, fecha_lanzamiento, cantidad_canciones]
    );

    res.status(201).json({ id_album: result.insertId });

  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
