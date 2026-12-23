// In this file we will have an Object literal with store the information of multipal envs

type envInfo = 'qa' | 'uat' | 'dev'
const environment = {
    'qa': {
        'apiBaseUrl': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/sign-in'
    },
    'uat': {
        'apiBaseUrl': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/sign-in'
    },
    'dev': {
        'apiBaseUrl': 'http://64.227.160.186:9000/',
        'uiBaseURL': 'http://phoenix.techwithjatin.com/sign-in'
    }
}

//Reading the value from the terminal!!! [Env value that the user will pass from the terminal]
// if user is not passing any value then it should fallback to the qa environment [qa will be default env]
const envName = (process.env.ENV?.toLowerCase() ?? 'qa') as envInfo;
console.log(envName);
if (environment[envName] == undefined) {
    throw new Error('Invalid Enviroment, Please select QA,UAT,DEV')
}

export const ENV = environment[envName];
console.log(environment['qa']);

