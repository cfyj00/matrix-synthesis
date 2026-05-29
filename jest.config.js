const nextJest = require('next/jest')
const createJestConfig = nextJest({ dir: './' })
module.exports = createJestConfig({
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^three$': '<rootDir>/__mocks__/three.ts',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
})
