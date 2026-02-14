import {joiValidator} from '../utils/joiValidator.js'


 export const validate = (schema) => {
  return (req, res, next) => {
        const { errors, value } = joiValidator(req.body, schema);
        
        
    if (errors) {
      return res.status(400).json({
        status: "failed",
        errors
      });
    }

   req.body = value;
    next();
  };
};



