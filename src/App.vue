<template>
  <div class="leftrouter">
    <div class="router">
      <div class="style-icon">
        <div
          class="option"
          v-for="(item, index) in imgarr"
          @click="Change(index)"
          :key="index"
        >
          <router-link :to="item.path">
            <img :src="item.active ? item.urls : item.url" /><br />
            <span class="routername">{{ item.text }}</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
  <router-view />
  <div v-show="shopShow" class="welcome">
    <!-- <img src="./assets/leftrouter/logo.png" alt="中镜科仪" class="zhongwei" /> -->
    <p>中镜科仪欢迎您使用！</p>
  </div>
</template>

<script>
import { createApp } from "vue";
import { Button } from "ant-design-vue";
import App from "./App";
import { pool } from "./hooks";
const app = createApp(App);
app.config.productionTip = false;
app.use(Button).mount("#app");
export default {
  data() {
    return {
      imgarr: [
        {
          id: 0,
          url: require("./assets/leftrouter/home.png"),
          urls: require("./assets/leftrouter/home-Filled.png"),
          active: false,
          text: "控制",
          path: "/home",
        },
        {
          id: 1,
          url: require("./assets/leftrouter/log.png"),
          urls: require("./assets/leftrouter/log-Filled.png"),
          active: false,
          text: "日志",
          path: "/log",
        },
        {
          id: 2,
          url: require("./assets/leftrouter/about.png"),
          urls: require("./assets/leftrouter/about-Filled.png"),
          active: false,
          text: "关于",
          path: "/about",
        },
        {
          id: 3,
          url: require("./assets/leftrouter/help.png"),
          urls: require("./assets/leftrouter/help-Filled.png"),
          active: false,
          text: "帮助",
          path: "/help",
        },
        {
          id: 4,
          url: require("./assets/leftrouter/setting.png"),
          urls: require("./assets/leftrouter/settings-Filled.png"),
          active: false,
          text: "设置",
          path: "/gongjian",
        },
        {
          id: 5,
          url: require("./assets/leftrouter/fenzibeng.png"),
          urls: require("./assets/leftrouter/fenzibeng-filled.png"),
          active: false,
          text: "分子泵",
          path: "/core",
        },
        {
          id: 6,
          url: require("./assets/leftrouter/logout.png"),
          urls: require("./assets/leftrouter/logout.png"),
          active: false,
          text: "退出",
          path: "/logout",
        },
      ],
      shopShow: true,
    };
  },
  methods: {
    Change(index) {
      this.imgarr.forEach(function(item) {
        item.active = false;
      });
      this.shopShow = false;
      this.imgarr[index].active = !this.imgarr[index].active;
    },
  },
  setup() {
    pool();
    return {
      pool,
    };
  },
};
</script>
<style lang="scss">
body {
  p {
    font-size: 25px;
  }
  div {
    font-size: 25px;
  }
  .ant-message-notice-content {
    min-width: 380px;
    font-size: 30px;
    vertical-align: middle;
  }
  .ant-btn {
    height: 50px;
    width: 160px;
    font-size: 25px;
    border-radius: 5px;
  }
  .ant_input {
    font-size: 25px;
  }
  .ant-modal-title {
    font-size: 25px;
  }
  .ant-modal-body {
    margin-left: 5px;
  }
  .ant-modal-footer {
    padding: 15px;
  }
  .ant-modal-footer .ant-btn + .ant-btn:not(.ant-dropdown-trigger) {
    margin-left: 15px;
  }
  background-color: #16161e;
  height: 768px;
}

.router {
  position: absolute;
  left: 0px;
  width: 90px;
  // height: 768px;
  height: 100%;
  color: #ffffff;
  background-color: #16161e;
  float: left;
  font-size: 14px;
  border-right: #0380f4 solid 2px;
  // display:flex;
}
.option {
  color: #ffffff;
  margin-top: 20px;
  text-align: center;
}
.main {
  position: absolute;
  top: 0;
  left: 90px;
  width: calc(100% - 90px);
  //   height: calc((100% - 768px)/2);
  height: 100%;
  background-color: #16161e;
}
.main_left {
  padding-left: 20px;
}
.leftrouter {
  height: 768px;
  background-color: #16161e;
}
.routername {
  font-size: 18px;
}
.style-icon {
  // margin-top: 5px;
  vertical-align: middle;
  // align-self:center;
}
.welcome {
  position: absolute;
  top: 240px;
  left: 400px;
  p {
    font-size: 40px;
    color: white;
    left: 20px;
  }
  img {
    position: relative;
    right: 3em;
    left: 3em; //表示左右距离相等
    // left: 50%;
  }
}
</style>
