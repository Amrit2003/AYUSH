const express = require("express");
const router = express.Router();
const { getDetail, submitInvest, getStartups, doInvest, getInvestedStartups } = require("../controllers/Invest.js");
const { auth } = require("../middlewares/auth.js");

router.post("/getDetail", auth, getDetail);
router.post("/submitInvestmentForm", auth, submitInvest);
router.post("/getStartups", getStartups);
router.post("/doInvest", auth, doInvest);
router.post("/getInvestedStartups", auth, getInvestedStartups);

module.exports = router;