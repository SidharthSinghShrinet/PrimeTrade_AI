const Router = require("express");
const { getprofile, updateProfile } = require("../controllers/profile.controller");
const authenticate = require("../middlewares/auth.middleware");
const router = Router();

router.get("/profile",authenticate,getprofile);
router.put("/update",authenticate,updateProfile);

module.exports = router;