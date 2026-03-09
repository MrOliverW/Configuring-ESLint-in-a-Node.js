When setting up a new project, it's always a good idea to test that the linter is working early on.

Used npm init -y command in terminal to create package.json file

Used npm init @eslint/config to install ESLint then, these questions were  asked

√ Which framework does your project use? · none
√ Does your project use TypeScript? · No / Yes
√ Where does your code run? · browser
i The config that you've selected requires the following dependencies:

eslint, @eslint/js, globals
√ Would you like to install them now? · No / Yes
√ Which package manager do you want to use? · npm
☕️Installing...

Once finished a new filed is created named eslint.config.mjs

From here, you can add rules to the eslint.config.mjs file applying to semicolons on quotes

Next a file named index.js was created to verify the linter is working.

Run the linter using "npx eslint index.js"

The output will let you know ("in red ink") if it detected any errors.


To save time, you can run "npx eslint index.js --fix to fix the error(s)
