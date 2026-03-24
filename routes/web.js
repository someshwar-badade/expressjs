const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/AuthController');
const auth = require('../middleware/auth');
const allowedRoles = require('../middleware/role');
const permission = require('../middleware/permission');
const ProcedureController = require('../controllers/ProcedureController');
const RoleController = require('../controllers/RoleController');


router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

router.get('/dashboard', auth, (req, res) => {
  res.json({ message: "Welcome", user: req.user });
});

router.post(
  '/users',
  auth,                      // ✅ first authenticate
  permission('create-user'), // ✅ then check permission
  (req, res) => {
    res.json({ message: "User created" });
  }
);



router.get('/procedures',auth, ProcedureController.index);
router.get('/procedures/:id',auth, ProcedureController.show);

router.put('/procedures/:id',auth,allowedRoles(['admin']), ProcedureController.update);
router.post('/procedures',auth,allowedRoles(['admin']), ProcedureController.store);
router.delete('/procedures/:id',auth,allowedRoles(['admin']), ProcedureController.destroy);


router.get('/roles',auth, RoleController.index);
router.get('/roles/:id',auth, RoleController.show);
router.put('/roles/:id',auth,allowedRoles(['admin']), RoleController.update);
router.post('/roles',auth, RoleController.store);
router.delete('/roles/:id',auth,allowedRoles(['admin']), RoleController.destroy);


module.exports = router;