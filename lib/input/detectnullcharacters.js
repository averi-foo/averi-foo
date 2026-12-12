'use strict';

const nullCharacterRegex = /\u0000/

module.exports = (req, fields) => fields.some(field => 
	req.body[field] != null && nullCharacterRegex.test(req.body[field])
);
