import js from '@eslint/js';
import globals from 'globals';

/* This is the configuration file for ESLint. It specifies the rules and settings 
   that ESLint will use when analyzing your code. */
export default [
  // Block 1: The Ignore list
  {
    ignores: ['eslint.config.mjs']
  },

  // Block 2: Recommended JS rules
  js.configs.recommended,

  // Block 3: Custom rules and language settings
  { 
    files: ['**/*.{js,mjs,cjs}'], 
    languageOptions: { 
      globals: {
        ...globals.browser,
        ...globals.node
      }
    },
    /* Custom rules for this project
     The linter will throw an error if semicolons are not used, 
     enforce single quotes for strings, 
     warn about unused variables, and allow console statements.*/
    rules: {
      'semi': ['error', 'always'],    
      'quotes': ['error', 'single'],  
      'no-unused-vars': 'warn',       
      'no-console': 'off'             
    }
  }
]; 