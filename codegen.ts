import { type CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'https://internship-social-media.purrweb.net/graphql',
  documents: ['src/shared/api/graphql/**/*.gql'],
  generates: {
    './src/shared/types/api-types.ts': {
      plugins: ['typescript'],
      config: {
        enumsAsTypes: true,
        nonOptionalTypename: true,
        esModule: true,
      },
    },
    'src/shared/api/graphql/': {
      preset: 'near-operation-file',
      presetConfig: {
        folder: '__generated__',
        extension: '.ts',
        baseTypesPath: '../../types/api-types',
      },
      plugins: ['typescript-operations', 'typescript-react-apollo'],
      config: {
        documentMode: 'graphQLTag',
        gqlImport: 'graphql-tag#gql',
        withHooks: true,
        withComponent: false,
        withHOC: false,
        esModule: true,
        nonOptionalTypename: true,
        importAll: false,
        useTypeImports: true,
      },
    },
  },
  overwrite: true,
  ignoreNoDocuments: true,
  hooks: {
    afterAllFileWrite: ['prettier --write'],
  },
};

export default config;
