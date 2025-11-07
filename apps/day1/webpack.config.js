const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin') // 引入插件

module.exports = {
  mode: 'development',
  entry: './src/main.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true,
  },
  plugins: [
    // 配置 HTML 插件：自动生成 HTML 并注入 JS
    new HtmlWebpackPlugin({
      title: 'FR', // HTML 标题（可选）
      template: './public/index.html',
      // 若需要自定义 HTML 模板，可添加：template: './public/index.html'
    }),
  ],
  devServer: {
    open: true,
    port: 3000,
  },
}
