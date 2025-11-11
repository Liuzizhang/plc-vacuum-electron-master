<template>
  <div class="main main_left">
    <h1 class="title">{{ title }}</h1>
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
      <div>
        <h3>中镜科仪</h3>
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
      // title: '帮助',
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
</style>
