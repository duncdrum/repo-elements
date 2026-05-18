import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';

const production = process.env.BUILD === 'production';

export default {
  input: 'src/repo-elements.js',
  output: {
    file: 'dist/repo-elements.js',
    format: 'es',
    sourcemap: !production
  },
  plugins: [
    resolve({ browser: true }),
    production &&
      terser({
        ecma: 2022,
        module: true,
        format: { comments: false }
      })
  ]
};
