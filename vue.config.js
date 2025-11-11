const { IgnorePlugin } = require("webpack");
const webpack = require("webpack");
module.exports = {
  pluginOptions: {
    electronBuilder: {
      nodeIntegration: true,
    },
    plugins: [
      new IgnorePlugin({
        resourceRegExp: /serialport/,
      }),
    ],
    electronBuilder: {
      preload: "src/preload.js",
      nodeIntegration: true,
      externals: ["serialport"],
      builderOptions: {
        asar: true, // 是否使用 asar 压缩安装包\
        artifactName: "Zw-Serialport- V1.0.1.8.exe", // 安装包名称模板
        // productName: "Zw-Serialport- V0.0.1", //项目名，也是生成的安装文件名，即aDemo.exe
        copyright: "Copyright © 2023", //版权信息
        directories: {
          output: "./dist_electron", //输出文件路径
        },
        // Windows 设置
        win: {
          icon: "./public/icon.ico", // 安装图标
          target: [
            {
              target: "nsis", // 安装包类型
              arch: ["x64"], // 安装包架构
            },
          ],
        },
        // DMG 设置
        dmg: {
          icon: "public/icon.ico", // 安装图标
        },
        nsis: {
          oneClick: false, // 是否一键安装
          perMachine: true, // 是否单机安装
          installerIcon: "public/icon.ico", // 安装图标
          uninstallerIcon: "public/icon.ico", // 卸载图标
          installerHeaderIcon: "public/icon.ico", // 安装时头部图标
          allowToChangeInstallationDirectory: true, // 是否允许用户自定义安装目录
          createDesktopShortcut: true, // 是否创建桌面图标
          createStartMenuShortcut: true, // 是否创建开始菜单图标
          // ShortcutName: 'Zw-Serialport', // 开始菜单图标名称
        },
        extraResources: [
          { from: "./resources/communications", to: "communications" },
        ],
      },
    },
  },
  configureWebpack: {
    plugins: [
      new webpack.DefinePlugin({
        "process.env": {
          PACKAGE_JSON: '"' + require("./package.json").version + '"',
          COMPANY: '"' + require("./package.json").author + '"',
        },
      }),
    ],
  },
};
