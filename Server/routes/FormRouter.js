const express = require("express");
const router = express.Router();

const {
    getForm,
    submitForm,
} = require("../controllers/FormCont");
const { auth } = require("../middlewares/auth");

router.post("/getForm", auth, getForm);
router.post("/submitForm",auth, submitForm);

// Keep these routes commented out until they are fully implemented
// router.post("/createForm", createForm);
// router.put("/updateForm/:id", updateForm);
// router.delete("/form/:id", deleteForm);

module.exports = router;