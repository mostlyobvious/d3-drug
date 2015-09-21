var path    = require('path');
var config  = {};

config.context =
  path.join(__dirname);
config.entry =
  { 'intro': './intro.js'
  }
config.output =
  { filename: '[name].js',
    publicPath: 'http://localhost:8080/build/',
  }
config.resolve =
  { extensions: ['', '.js'],
    modulesDirectories: ['node_modules'],
  }
config.module =
  { loaders: [ { test: /\.js$/,
                 loaders: ['babel-loader'],
               },
             ]
  }
config.devServer =
  { contentBase: path.join(__dirname)
  }

module.exports = config;

