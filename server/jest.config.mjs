export default {
    extensionsToTreatAsEsm: ['.ts'],
    testEnvironment: 'node',
    transform: {
        '^.+\\.tsx?$': ['@swc/jest', {
            jsc: {
                parser: {
                    syntax: 'typescript',
                },
                target: 'es2022',
            },
            module: {
                type: 'es6',
            },
        }],
    },
};
