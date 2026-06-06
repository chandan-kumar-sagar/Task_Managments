const express = require("express");
const router = express.Router();

const employeeController = require("../controller/empcotroller");
const taskController = require("../controller/taskcontroller");

router.post("/data/createemployee", employeeController.createemployee);
router.get("/data/getemployer", employeeController.getemployer);
router.patch("/data/updateemployee/:id", employeeController.updateemployee);
router.delete("/data/deleteemployee/:id", employeeController.deleteemployee);

router.post("/data/createtask", taskController.createtask);
router.get("/data/gettask", taskController.gettask);

module.exports = router;
