'use strict';

const nullCharacterRegex = /\u0000/

module.exports = (req, fields) => {
	fields.some(field => {
		if (req.body[field] != null && nullCharacterRegex.test(req.body[field])) {
			return true;
		}
	})
	
	return false;
};
