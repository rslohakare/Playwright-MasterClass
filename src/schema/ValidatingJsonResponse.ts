//How to validate JSON SChema response using AJV

import Ajv from 'ajv';
import loginResponseSchema from './login-response.schema.json';

const ajv = new Ajv();  //Obj of ajv Class

const dummyResponse = {
    status: "Success",
    data: {
        token: 'aaadfg'
    }
}
ajv.compile(loginResponseSchema)

const validate = ajv.compile(loginResponseSchema); //we are passing Json schema 
//to compiler method and returns the checker function

const result = validate(dummyResponse);
console.log(result);


console.log(ajv.errorsText(validate.errors));

