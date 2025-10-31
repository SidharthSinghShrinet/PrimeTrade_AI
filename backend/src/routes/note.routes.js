const Router = require("express");
const router = Router();
const { createNote, getAllNotes,updateNotes, deleteNote, getFilteredProduct } = require("../controllers/note.controller");
const authenticate = require("../middlewares/auth.middleware");

router.post("/create",authenticate,createNote);
router.get("/notes",authenticate,getAllNotes);
router.put("/update/:id",authenticate,updateNotes);
router.delete("/delete/:id",authenticate,deleteNote);
router.get("/filtered",authenticate,getFilteredProduct);

module.exports = router;