import joi from 'joi';



export const tasksSchema = joi.object({
    title:joi.string().min(3).max(300).required()
})