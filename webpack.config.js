import path from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";
import CopyWebpackPlugin from "copy-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import CssMinimizerWebpackPlugin from "css-minimizer-webpack-plugin";
import TerserPlugin from "terser-webpack-plugin";
import EslintWebpackPlugin from "eslint-webpack-plugin";

const IS_DEV = process.env.NODE_ENV === "development";
const IS_PROD = process.env.NODE_ENV === "production";

// console.log("IS DEV:", IS_DEV);
// console.log("IS PROD:", IS_PROD);

const optimize = () => {
  const config = {
    splitChunks: {
      chunks: "all",
    },
    minimizer: [new CssMinimizerWebpackPlugin(), new TerserPlugin()],
  };
  if (IS_PROD) {
    //Add production
  }
  if (IS_DEV) {
    //Add dev
  }
  return config;
};

const getFilename = (ext) =>
  `assets/${ext}/[name]${IS_DEV ? "" : ".[fullhash]"}.${ext}`;

const setCssLoaders = (extra) => {
  const loaders = [MiniCssExtractPlugin.loader, "css-loader"];
  if (extra) {
    loaders.push(extra);
  }
  return loaders;
};

const setJsLoaders = (extra) => {
  const loaders = {
    loader: "babel-loader",
    options: {
      presets: ["@babel/preset-env"],
    },
  };
  if (extra) {
    loaders.options.presets.push(extra);
  }
  return loaders;
};

const setPlugins = () => {
  const plugins = [
    new HtmlWebpackPlugin({
      template: "./index.html",
    }),
    new CleanWebpackPlugin(),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, "src", "favicon.png"),
          to: path.resolve(__dirname, "dist", "favicon.png"),
        },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: getFilename("css"),
    }),
    new EslintWebpackPlugin({
      extensions: ["js"],
      configType: "eslintrc",
      fix: true,
    }),
  ];

  if (IS_PROD) {
    //Add production
  }
  if (IS_DEV) {
    //Add dev
  }
  return plugins;
};

// эмуляция __dirname в ES-модулях
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
  mode: IS_PROD ? "production" : "development",
  context: path.resolve(__dirname, "src"),
  entry: {
    main: "./index.jsx",
    stat: "./statistics.ts",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: getFilename("js"),
    // clean: true,
  },
  resolve: {
    extensions: [".js", ".json", ".jsx", ".ts", ".tsx"],
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@model": path.resolve(__dirname, "src/model"),
      "@css": path.resolve(__dirname, "src/css"),
      "@assets": path.resolve(__dirname, "src/assets"),
      "@less": path.resolve(__dirname, "src/less"),
      "@scss": path.resolve(__dirname, "src/scss"),
      "@sass": path.resolve(__dirname, "src/sass"),
    },
  },
  target: "web",
  devServer: {
    port: 4200,
    hot: false,
  },
  devtool: IS_DEV ? "source-map" : false,
  plugins: setPlugins(),
  optimization: optimize(),
  performance: {
    maxAssetSize: 3 * 1024 * 1024, // 1 MB
    maxEntrypointSize: 3 * 1024 * 1024, // 1 MB
    hints: "warning", // можно "error" или false, если не нужны вовсе
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        use: setJsLoaders(),
      },
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: setJsLoaders("@babel/preset-typescript"),
      },
      {
        test: /\.jsx$/,
        exclude: /node_modules/,
        use: setJsLoaders("@babel/preset-react"),
      },
      {
        test: /\.css$/,
        use: setCssLoaders(),
      },
      {
        test: /\.s[ac]ss$/,
        use: setCssLoaders("sass-loader"),
      },
      {
        test: /\.less$/,
        use: setCssLoaders("less-loader"),
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/images/[name].[contenthash][ext]",
        },
      },
      {
        test: /\.(woff|woff2|ttf|eot|otf)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[name].[contenthash][ext]",
        },
      },
      {
        test: /\.xml$/,
        use: ["xml-loader"],
      },
      {
        test: /\.csv$/,
        use: ["csv-loader"],
      },
    ],
  },
};
