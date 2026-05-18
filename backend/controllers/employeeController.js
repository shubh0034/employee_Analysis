const Employee = require('../models/Employee');

exports.createEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    if (!name || !email || !department || performanceScore == null || experience == null) {
      return res.status(400).json({ message: 'Name, email, department, performance score and experience are required.' });
    }

    const existingEmployee = await Employee.findOne({ email: email.toLowerCase() });
    if (existingEmployee) {
      return res.status(409).json({ message: 'Employee with this email already exists.' });
    }

    const employee = new Employee({
      name,
      email: email.toLowerCase(),
      department,
      skills: Array.isArray(skills) ? skills : skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      performanceScore,
      experience
    });

    await employee.save();
    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

exports.getEmployees = async (req, res, next) => {
  try {
    const { department, name, skill } = req.query;
    const query = {};

    if (department) {
      query.department = new RegExp(department, 'i');
    }
    if (name) {
      query.name = new RegExp(name, 'i');
    }
    if (skill) {
      query.skills = { $in: [new RegExp(skill, 'i')] };
    }

    const employees = await Employee.find(query).sort({ performanceScore: -1, experience: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

exports.getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found.' });
    }
    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const updates = req.body;
    if (updates.email) updates.email = updates.email.toLowerCase();

    const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found.' });
    }

    res.json(employee);
  } catch (error) {
    next(error);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found.' });
    }
    res.json({ message: 'Employee removed successfully.' });
  } catch (error) {
    next(error);
  }
};
