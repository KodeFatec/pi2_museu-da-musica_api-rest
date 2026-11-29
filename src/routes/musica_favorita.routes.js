const express = require("express");
const musicaFavoritaController = require("../controllers/musica_favorita.controller");
const validarResultado = require("../middleware/validarResultado");
const {
  validarMusicaFavorita,
} = require("../validators/musica_favorita.validator");
const { autenticarJwt } = require("../middleware/autenticacaoJwt");

const router = express.Router();

router.use(autenticarJwt);

router.get("/", musicaFavoritaController.listar);
router.get("/:id_usuario", musicaFavoritaController.listar);

router.post(
  "/",
  validarMusicaFavorita,
  validarResultado,
  musicaFavoritaController.criar,
);

router.delete("/:id_usuario/:id_musica", musicaFavoritaController.remover);
router.delete("/:id_musica", musicaFavoritaController.remover);

module.exports = router;
