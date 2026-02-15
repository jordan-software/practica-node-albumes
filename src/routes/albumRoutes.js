const express = require("express");
const router = express.Router();
const albumController = require("../controllers/albumControllers");

router.get("/", albumController.getAlbumes);
router.post("/", albumController.createAlbum);

module.exports = router;
