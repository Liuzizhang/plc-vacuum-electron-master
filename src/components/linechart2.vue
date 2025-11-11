<template>
  <div class="main_left" ref="chart" v-my-directive="divchange" style="width: 100%; height: 100%"></div>
</template>
<script setup name="line">
import * as echarts from "echarts";
import { defineProps, onMounted, onUnmounted, markRaw, watch, ref, reactive } from "vue";
import _ from "lodash";
const chart = ref(null);
const props = defineProps({
  chartdata: {
    type: Object,
    default: () => ({
      //     title: {
      //   text: '真空度测量',
      //   subtext: '当前数据：'
      // },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          label: {
            backgroundColor: '#6a7985'
          },
          animation: true
        }
      },
      toolbox: {
        show: true,
        feature: {
          saveAsImage: {}
        }
      },
      xAxis: {
        type: 'category',
        splitLine: {
          show: true
        },
        boundaryGap: false,
        data: [
          "00:00","00:01","00:02","00:03","00:04","00:05","00:06","00:07","00:08","00:09",
          "00:10","00:11","00:12","00:13","00:14","00:15","00:16","00:17","00:18","00:19",
          "00:20","00:21","00:22","00:23","00:24","00:25","00:26","00:27","00:28","00:29", 
          "00:30","00:31","00:32","00:33","00:34","00:35","00:36","00:37","00:38","00:39",
          "00:40","00:41","00:42","00:43","00:44","00:45","00:46","00:47","00:48","00:49",
          "01:00","01:01","01:02","01:03","01:04","01:05","01:06","01:07","01:08","01:09",
          "01:10","01:11","01:12","01:13","01:14","01:15","01:16","01:17","01:18","01:19",
          "01:20","01:21","01:22","01:23","01:24","01:25","01:26","01:27","01:28","01:29", 
          "01:30","01:31","01:32","01:33","01:34","01:35","01:36","01:37","01:38","01:39",
          "01:40","01:41","01:42","01:43","01:44","01:45","01:46","01:47","01:48","01:49",
        ],
      },
      yAxis: {
        // type: 'value',
        type: 'log',                 //'log' 是对数轴。适用于对数数据
        min: 0.0001,                      //从几开始
        logBase: 10,             //增加的倍数
        axisPointer: {
          snap: true
        }
      },
      series: [
        {
          name: 'Electricity',
          type: 'line',
          smooth: true,
          data: [
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000,
          100000,100000,100000,100000,100000,100000,100000,100000,100000,100000
        ],
        }
      ]
    }),
  },
});
const customObject = reactive({
  chartInstance: {
    xAxis: {
      type: "category",
    },
    yAxis: {
      type: "value",
    },
  },
});
const initChart = () => {
  customObject.chartInstance = markRaw(echarts.init(chart.value));
  const initOption = {
    //   title: {
    //   text: '真空度测量',
    //   subtext: '测量点'
    // },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      }
    },
    toolbox: {
      show: true,
      feature: {
        saveAsImage: {}
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      // prettier-ignore
    },
    yAxis: {
      type: 'log',                 //'log' 是对数轴。适用于对数数据
        min: 0.0001,                      //从几开始
        logBase: 10,             //增加的倍数
      axisLabel: {
        // formatter: '{value} W'
      },
      axisPointer: {
        snap: true
      }
    },
  };
  customObject.chartInstance.setOption(initOption);
};
const updateChart = _.debounce(() => {
  const updateOption = props.chartdata;
  customObject.chartInstance.setOption(updateOption);
}, 200);
const debouncedHandleWindowResize = _.debounce(() => {
  if (!customObject.chartInstance) return;
  customObject.chartInstance.resize();
}, 200);
const vMyDirective = {
  beforeMount(el, binding) {
    let width = "";
    let height = "";
    function isReize() {
      const style = document.defaultView.getComputedStyle(el);
      if (width !== style.width || height !== style.height) {
        binding.value();
      }
      width = style.width;
      height = style.height;
    }
    el.__vueSetInterval__ = setInterval(isReize, 300);
  },
  unmounted(el) {
    clearInterval(el.__vueSetInterval__);
  },
};
const divchange = () => {
  // 当宽高变化时就会执行
  debouncedHandleWindowResize();
};
onMounted(() => {
  initChart();
  updateChart();
  window.addEventListener("resize", debouncedHandleWindowResize);
});
onUnmounted(() => {
  window.removeEventListener("resize", debouncedHandleWindowResize);
});
watch(
  () => props.chartdata,
  () => {
    updateChart();
  },
  { deep: true }
);
</script>  