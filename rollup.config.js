import { babel } from '@rollup/plugin-babel';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { terser } from 'rollup-plugin-terser';
import nodePolyfills from 'rollup-plugin-node-polyfills';
import typescript from '@rollup/plugin-typescript';
// import copy from 'rollup-plugin-copy';

import pkg from './package.json';
// 根据环境判断是否压缩
const isProduction = process.env.NODE_ENV === 'production';

export default [
    // 浏览器兼容的 UMD 构建
    {
        input: 'src/main.ts',
        output: {
            name: 'handleI18nData', // UMD 全局变量名
            file: pkg.browser,
            format: 'umd',
            inlineDynamicImports: true,
            // sourcemap: true

            // entryFileNames: 'index.js', // 主入口文件名
            // format: 'es',
            // exports: 'named',
            // chunkFileNames: '[name].js', // 使用原始的模块名称，避免添加哈希
        },
        plugins: [
            nodePolyfills({
                // 排除那些不需要 polyfill 或者无法有效 polyfill 的模块
                exclude: ['url', 'path'] // 关键：排除 module 模块
            }), // 为浏览器提供Node.js内置模块的polyfill:cite[9]
            resolve({ browser: true, preferBuiltins: false }), // 解析第三方模块，优先浏览器版本:cite[4]:cite[5]
            commonjs(), // 将 CommonJS 模块转换为 ES6
            typescript({
                declaration: false,
                sourceMap: false,
                exclude: ['node_modules/**']
            }),
            babel({
                babelHelpers: 'bundled',
                exclude: ['node_modules/**'],
                extensions: ['.js', '.ts'],
            }),
            terser() // 压缩代码
        ]
    },
    // Node.js 兼容的 CommonJS 构建
    {
        input: 'src/main.ts',
        output: {
            file: pkg.main,
            format: 'cjs',
            // sourcemap: true,
            exports: 'named',
            inlineDynamicImports: true,
        },
        plugins: [
            resolve({ preferBuiltins: true }), // Node.js 构建，优先使用内置模块
            commonjs(),
            typescript({
                declaration: false,
                sourceMap: false,
                exclude: ['node_modules/**']
            }),
            babel({
                babelHelpers: 'bundled',
                extensions: ['.js', '.ts'],
                exclude: ['node_modules/**']
            }),
            // 通常不需要为 Node.js 压缩，但可以添加
            // terser()
        ]
    },
    // ES 模块构建 (供支持 ESM 的打包工具或环境使用)
    {
        input: 'src/main.ts',
        output: {
            file: pkg.module,
            format: 'es',
            // sourcemap: true,
            inlineDynamicImports: true,
        },
        plugins: [
            resolve({ preferBuiltins: true }), // 或者根据目标环境调整
            commonjs(),
            typescript({
                declaration: true,
                tsconfig: './tsconfig.json',
                // declarationDir: 'dist',
                sourceMap: false,
                // importHelpers: true,
                // rootDir: 'src'
            }),
            babel({
                babelHelpers: 'bundled',
                extensions: ['.js', '.ts'],
                exclude: ['node_modules/**']
            }),
            // terser()
        ]
    }
]