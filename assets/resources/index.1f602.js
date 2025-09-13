System.register("chunks:///_virtual/resources", ['./Scene.ts'], function () {
  'use strict';

  return {
    setters: [null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/Scene.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  'use strict';

  var _applyDecoratedDescriptor, _inheritsLoose, _createForOfIteratorHelperLoose, _initializerDefineProperty, _assertThisInitialized, _asyncToGenerator, _regeneratorRuntime, cclegacy, _decorator, Label, Component;

  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;

      cclegacy._RF.push({}, "dbed4gimRVIvptyFPzvHL4N", "Scene", undefined);

      var ccclass = _decorator.ccclass,
          property = _decorator.property;
      var Scene = exports('Scene', (_dec = ccclass('Scene'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Scene, _Component);

        function Scene() {
          var _this;

          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }

          _this = _Component.call.apply(_Component, [this].concat(args)) || this;

          _initializerDefineProperty(_this, "title", _descriptor, _assertThisInitialized(_this));

          return _this;
        }

        var _proto = Scene.prototype;

        _proto.start = function start() {
          this.initTelegram();
        };

        _proto.update = function update(deltaTime) {};

        _proto.loadTelegramSDK = function loadTelegramSDK() {
          // this.url.string = 'loadTelegramSDK'
          return new Promise(function (resolve, reject) {
            if (window['Telegram'] && window['Telegram'].WebApp) {
              // Telegram SDK 已经加载
              console.log('Telegram SDK 已经加载:', window['Telegram']);
              window['Telegram'].WebApp.ready();
              resolve();
              return;
            }

            var script = document.createElement('script');
            script.src = 'https://telegram.org/js/telegram-web-app.js';

            script.onload = function () {
              console.log('SDK 加载成功:', window['Telegram']);
              window['Telegram'].WebApp.ready(); // SDK 加载成功

              resolve();
            };

            script.onerror = function (error) {
              console.log('SDK 加载失败:', error); // SDK 加载失败

              reject(error);
            };

            document.head.appendChild(script);
          });
        };

        _proto.processInitData = function processInitData() {
          var _window$Telegram, _window$Telegram$WebA;

          var initData = (_window$Telegram = window['Telegram']) == null ? void 0 : (_window$Telegram$WebA = _window$Telegram.WebApp) == null ? void 0 : _window$Telegram$WebA.initData;

          if (initData) {
            var searchParams = new URLSearchParams(initData);
            var WebAppData = {};

            for (var _iterator = _createForOfIteratorHelperLoose(searchParams.entries()), _step; !(_step = _iterator()).done;) {
              var _step$value = _step.value,
                  key = _step$value[0],
                  value = _step$value[1];
              WebAppData[key] = value;
            }

            console.log('WebAppData:', WebAppData); // 获取用户信息

            var user = window['Telegram'].WebApp.initDataUnsafe;
            console.log('User:', user); // this.title.string = user;
            // this.WebAppData = WebAppData;
            // 处理窗口大小变化

            window['Telegram'].WebApp.onEvent('resize', function () {
              // 更新 UI
              console.log('更新 UI:');
            }); // this.tgInitData = initData;
          } else {
            console.warn('Telegram WebApp initData is not available.');
          }
        };

        _proto.initTelegram = /*#__PURE__*/function () {
          var _initTelegram = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) {
                switch (_context.prev = _context.next) {
                  case 0:
                    _context.prev = 0;
                    _context.next = 3;
                    return this.loadTelegramSDK();

                  case 3:
                    this.processInitData();
                    _context.next = 9;
                    break;

                  case 6:
                    _context.prev = 6;
                    _context.t0 = _context["catch"](0);
                    console.error('Failed to load Telegram SDK:', _context.t0);

                  case 9:
                  case "end":
                    return _context.stop();
                }
              }
            }, _callee, this, [[0, 6]]);
          }));

          function initTelegram() {
            return _initTelegram.apply(this, arguments);
          }

          return initTelegram;
        }();

        return Scene;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "title", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));

      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/resources', 'chunks:///_virtual/resources'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});