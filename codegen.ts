import { type CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'https://internship-social-media.purrweb.net/graphql',
  documents: ['src/**/*.gql'],
  generates: {
    'src/': {
      preset: 'near-operation-file',
      presetConfig: {
        folder: '__generated__',
        extension: '.tsx',
        baseTypesPath: './src/shared/types/api-types.d.ts',
      },
      plugins: ['typescript-operations', 'typescript-react-apollo'],
      config: {
        documentMode: 'documentNodeImportFragments',
        namingConvention: {
          enumValues: 'keep',
        },
        nonOptionalTypename: true,
        dedupeOperationSuffix: true,
        omitOperationSuffix: true,
        withHooks: true,
        withComponent: false,
        withHOC: false,
        reactApolloVersion: 3,
      },
    },
    './src/shared/types/api-types.d.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
    },
  },
  overwrite: true,
  ignoreNoDocuments: true,
  hooks: {
    afterAllFileWrite: ['prettier --write'],
  },
};

export default config;
