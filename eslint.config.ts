import antfu from '@antfu/eslint-config'

export default antfu(
  {},
  {
    rules: {
      'antfu/no-top-level-await': 'off',
      'vue/component-name-in-template-casing': [
        'error',
        'PascalCase',
        {
          registeredComponentsOnly: false,
          ignores: [],
        },
      ],
      'ts/no-namespace': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'jsdoc/check-param-names': ['off'],
    },
  },
)
