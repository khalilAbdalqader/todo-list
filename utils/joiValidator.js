export const joiValidator = (data, schema) => {
  const { error, value } = schema.validate(data, {
    abortEarly: false,    
    stripUnknown: true     
  });


  if (error) {
    return {
      errors: error.details.map(err => err.message),
      value: null
    };
  }

  return {
    errors: null,
    value
  };
  
};
