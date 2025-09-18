const Role = require('../models/role.model');

async function seedRoles() {
  const defaultRoles = [
    { roleName: 'admin', accessModules: ['users', 'roles'], active: true },
  ];

  for (const role of defaultRoles) {
    const exists = await Role.findOne({ roleName: role.roleName });
    if (!exists) {
      await Role.create(role);
      console.log(`✅ Role created: ${role.roleName}`);
    }
  }
}

module.exports = seedRoles;