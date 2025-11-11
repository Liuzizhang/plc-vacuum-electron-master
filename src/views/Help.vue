<template>
  <div class="main main_left">
    <!-- <h1 class="title">{{ title }}</h1> -->
    <a-carousel arrows>
      <template #prevArrow>
        <div class="custom-slick-arrow" style="left: 10px; z-index: 111;">
          <left-circle-outlined />
        </div>
      </template>
      <template #nextArrow>
        <div class="custom-slick-arrow" style="right: 10px">
          <right-circle-outlined />
        </div>
      </template>
      <!-- <div class="fu"><img src="../assets/leftrouter/zhu.png" alt="" ></div> -->
      <div>
        <h3>开机：点击手动模式，点击启动设备</h3>
      </div>
      <div><h3>大气：开启机械泵，开启上预抽阀</h3></div>
      <div>
        <h3>低真空：小于1Pa，关上预抽阀，开下预抽阀，开分子泵，开启主阀</h3>
      </div>
      <div><h3>高真空：小于1.0的-3Pa，开启加热开关，操作电流</h3></div>
      <div><h3>换料：关闭主阀，开启放气阀，换料</h3></div>
      <div>
        <h3>二次抽：关闭放气阀，关下预抽阀，开上预抽阀</h3>
      </div>
      <div>
        <h3>关机：关主阀，关分子泵，等10分钟，关其他阀门，关机械泵</h3>
      </div>
    </a-carousel>
  </div>
</template>
<script>
import { LeftCircleOutlined, RightCircleOutlined } from "@ant-design/icons-vue";
import { defineComponent, onMounted } from "vue";

export default defineComponent({
  components: {
    LeftCircleOutlined,
    RightCircleOutlined,
  },

  setup() {
    onMounted(() => {
      // COM =openPort('COM3')
      // console.log('COM接收数据：', readCom(COM))
    });
    return {
      title: "帮助",
    };
  },
});
</script>
<style scoped>
.title {
  text-align: center;
  font-size: 20px;
  color: aliceblue;
  margin: 10px;
}
.ant-carousel {
  margin-top: calc(50% - 300px);
}
.ant-carousel :deep(.slick-slide) {
  text-align: center;
  height: 400px;
  line-height: 500px;
  background: #364d79;
  overflow: hidden;
}

.ant-carousel :deep(.slick-arrow.custom-slick-arrow) {
  width: 25px;
  height: 25px;
  font-size: 25px;
  color: #fff;
  background-color: rgba(31, 45, 61, 0.11);
  opacity: 0.3;
}
.ant-carousel :deep(.custom-slick-arrow:before) {
  display: none;
}
.ant-carousel :deep(.custom-slick-arrow:hover) {
  opacity: 0.5;
}

.ant-carousel :deep(.slick-slide h3) {
  color: #fff;
}

.fu {
  position: absolute;
  top: calc(50%);
  /* left:calc(20px); */
  left: 1200px;
}
</style>
