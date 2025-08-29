'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const adminPass = await bcrypt.hash('admin123', 10);
    const teacherPass = await bcrypt.hash('teacher123', 10);
    const studentPass = await bcrypt.hash('student123', 10);

    // roles
    await queryInterface.bulkInsert('roles', [
      { name: 'admin' },
      { name: 'teacher' },
      { name: 'student' }
    ], {});

    // users
    await queryInterface.bulkInsert('users', [
      { name: 'Admin User', email: 'admin@school.com', password: adminPass, role_id: 1, created_at: new Date(), updated_at: new Date() },
      { name: 'John Teacher', email: 'john.teacher@school.com', password: teacherPass, role_id: 2, created_at: new Date(), updated_at: new Date() },
      { name: 'Jane Student', email: 'jane.student@school.com', password: studentPass, role_id: 3, created_at: new Date(), updated_at: new Date() }
    ], {});

    // teachers
    await queryInterface.bulkInsert('teachers', [
      { user_id: 2, subject: 'Mathematics', created_at: new Date(), updated_at: new Date() }
    ], {});

    // classes
    await queryInterface.bulkInsert('classes', [
      { name: 'Class A', grade: 'Grade 5', created_at: new Date(), updated_at: new Date() },
      { name: 'Class B', grade: 'Grade 6', created_at: new Date(), updated_at: new Date() }
    ], {});

    // students
    await queryInterface.bulkInsert('students', [
      { user_id: 3, admission_number: 'ADM001', class_id: 1, created_at: new Date(), updated_at: new Date() }
    ], {});

    // teacher_classes
    await queryInterface.bulkInsert('teacher_classes', [
      { teacher_id: 1, class_id: 1 }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('teacher_classes', null, {});
    await queryInterface.bulkDelete('students', null, {});
    await queryInterface.bulkDelete('classes', null, {});
    await queryInterface.bulkDelete('teachers', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('roles', null, {});
  }
};
