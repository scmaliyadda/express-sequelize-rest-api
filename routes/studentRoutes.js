const express = require('express');
const { body, validationResult } = require('express-validator');
const Student = require('../models/student');

const router = express.Router();

// retrieve all (/students)
router.get('/', async (req, res) => {                                                                             
    const {name,program, page=1, limit= 10} = req.query
    let students = await student.findAll()
    if (name && name.trim() !== "") {
        students = await Student.findAll({
            where: {
              name
            }
          });
    }
    if (program && program.trim()!== ""){
        students = await Student.findAll({
            where:{
                program
            }
        })}
    if (students === undefined || students.length === 0 ||students[0]===""){
        res.status(404).json({
            error: "We could not find any students."
        })
    }
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    students = students.slice(startIndex, endIndex);
    res
    .status(200)
    .json(students);
});

router.get('/:id', async (req, res) => {
    const student = await Student.findByPk(req.params.id)
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
});
router.post(
    '/',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email required'),
        body('program').notEmpty().withMessage('Program is required')
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            console.log("errors:" + errors);
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const student = await Student.create(req.body);
            res.status(201).json(student);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
);
router.put(
    '/:id',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email required'),
        body('program').notEmpty().withMessage('Program is required')
    ],
    async (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            console.log("errors:" + errors);
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const student = await Student.findByPk(req.params.id);
            if (!student) return res.status(404).json({ error: 'Student not found' });

            await student.update(req.body);
            res.status(200).json(student);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
);
router.delete('/:id', async (req, res) => {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });

    await student.destroy();
    res.json({ message: 'Student deleted successfully' });
});

module.exports = router;