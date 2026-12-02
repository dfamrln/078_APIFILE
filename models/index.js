'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(
	config.database,
	config.username,
	config.password,
	{
		host: config.host,
		port: config.port,
		dialect: config.dialect,
		logging: config.logging
	}
);

const db = {
	sequelize,
	Sequelize
};

fs.readdirSync(__dirname)
	.filter((file) =>
		file !== 'index.js' &&
		file.endsWith('.js') &&
		!file.startsWith('.')
	)
	.forEach((file) => {
		const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
		db[model.name] = model;
	});

Object.values(db).forEach((model) => {
	if (model && typeof model.associate === 'function') {
		model.associate(db);
	}
});

module.exports = db;
