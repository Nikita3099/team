import path from 'path';

export default {
  mode: 'development', // или 'production'
  entry: './src/index.js', // точка входа
  output: {
    filename: 'main.js',
    path: path.resolve('./dist'),
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
