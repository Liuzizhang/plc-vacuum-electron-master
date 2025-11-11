<template>
  <div class="main">
    <div class="main_left">
      <div class="title">
        <img src="../assets/leftrouter/logo.jpg" alt="" class="logo" /> ——
        ZJKY-150&nbsp;高&nbsp;真&nbsp;空&nbsp;镀&nbsp;膜&nbsp;系&nbsp;统
      </div>
      <div class="status">
        <div class="time">
          <span>{{ timer }}</span>
        </div>
        <div class="start">
          <span>设备状态：{{ start }}</span>
        </div>
        <div class="mode">
          <span>设备模式：{{ mode }}</span>
        </div>
        <div class="runtime">
          <span>本次运行时间：{{ runtime }}</span>
        </div>
      </div>
      <div>
        <a-button type="primary" @click="showModal1" class="beginbtn">
          <span>{{ start_text }}设备</span>
        </a-button>
        <a-modal
          v-model:visible="visible1"
          title="设备开关"
          ok-text="确认"
          :maskClosable="false"
          cancel-text="取消"
          @ok="hideModal1"
        >
          <p>当前设备{{ start }}，确认{{ start_text }}设备吗？</p>
        </a-modal>
        <a-button type="primary" @click="showModal2" class="workmode">
          <span>{{ mode_2 }}</span>
        </a-button>
        <a-modal
          v-model:visible="visible2"
          title="切换模式"
          ok-text="确认"
          :maskClosable="false"
          cancel-text="取消"
          @ok="hideModal2"
        >
          <p>当前模式为{{ mode }}，确认切换为{{ mode_2 }}吗？</p>
        </a-modal>
        <a-button type="primary" @click="warningclose" :class="closewarning">
          <span>关闭报警</span>
        </a-button>
        <a-button type="primary" @click="showModal3" class="dianliubtn">
          <span>{{ dianliu_status2 }}</span>
        </a-button>
        <a-modal
          v-model:visible="visible3"
          title="加热开关"
          ok-text="确认"
          :maskClosable="false"
          cancel-text="取消"
          @ok="hideModal3"
        >
          <p>
            当前状态为{{ dianliu_status }}，确认进行{{ dianliu_status2 }}吗？
          </p>
        </a-modal>
        <span class="send_text"
          >当前指令：{{ send_zhiling }}，指令状态：{{ send_text }}</span
        >
      </div>
    </div>
    <div class="slider main_left">
      <a-slider
        vertical
        tooltipPlacement="left"
        :marks="marks"
        v-model:value="I_value"
        :tip-formatter="formatter"
        :tooltip-visible="true"
        @afterChange="onAfterChange(I_value)"
        max="20"
      />
    </div>
    <div class="machine main_left">
      <img
        v-for="(item, index) in img_render"
        :key="index"
        :src="item.imgurl"
        :title="item.title"
        :class="item.classlist"
      />
      <img
        v-for="(item, index) in img"
        :key="index"
        :src="item.imgurl"
        :title="item.title"
        :class="item.classlist"
        @click="showModal(item)"
      />
      <a-modal
        v-for="(item, index) in img"
        :key="index"
        v-model:visible="visble_m"
        :title="listed_item.title"
        :maskClosable="false"
        ok-text="确认"
        cancel-text="取消"
        @ok="hideModal(listed_item)"
      >
        <p>确认控制{{ switched_status }}{{ listed_item.title }}吗？</p>
      </a-modal>
    </div>
    <div>
      <a-result :class="zhenkongresult">
        <template #icon>
          <img src="../assets/red.png" @click="zhenkongqueren" />
        </template>
      </a-result>
      <a-button type="primary" @click="Continue" :class="Continueto">
        <span>继续</span>
      </a-button>
      <p class="biaoshi1">上预抽</p>
      <p class="biaoshi2">下预抽</p>
      <p class="biaoshi3">主阀</p>
      <p class="biaoshi4">放气阀</p>
      <a-modal
        v-model:visible="visible4"
        title="短路重置"
        ok-text="确认"
        :maskClosable="false"
        @ok="heatingreset"
      >
        <template #footer>
          <a-button
            key="submit"
            type="primary"
            :loading="loading"
            @click="heatingreset"
            >短路重置</a-button
          >
        </template>
        <p>加热部分过载，已记录，请点击重置</p>
      </a-modal>
    </div>
    <div class="chart chart1">
      <Line2 :chartdata="customObject.chartOption1" />
      <div class="chart-data1 main_left">
        <span>当前真空度：{{ nowdata }}Pa</span>
      </div>
    </div>
    <div class="chart chart2">
      <Line :chartdata="customObject.chartOption2" />
      <div class="chart-data2 main_left">
        <span>当前电流：&nbsp;&nbsp;{{ nowdata2 }}A</span>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, ref, createVNode, onMounted, onUnmounted } from "vue";
import { message } from "ant-design-vue";
import Line from "../components/linechart.vue";
import Line2 from "../components/linechart2.vue";
import { main, encryption, decryption, datetime } from "../hooks/index";
import sq3 from "sqlite3";
import { cloneDeep } from "lodash-es";
var port;
var port_heating;
var port_fenzi;
var hexData = []; //  控制结果
var hexData_heating = []; //  控制结果
var hexData_fenzi = []; //  控制结果
var sendlevel = 0;
// var isOpen = false //  串口是否打开
var mode = ref("");
var mode_2 = ref("");
const dianliu_status = ref("");
const dianliu_status2 = ref("");
const runtime = ref("00:00:00");
var start = ref("");
var start_text = ref("启动");
var now = ref(0);
var last = ref(0);
var timer = ref(datetime());
const zhenkongresult = ref("zhenkongunresult");
const Continueto = ref("unContinueto");
const closewarning = ref("openwarning");
const visible1 = ref(false);
const visible2 = ref(false);
const visible3 = ref(false);
const visible4 = ref(false);
const sqlite3 = sq3.verbose();
const db = new sqlite3.Database("test.db");
const yaml = require("js-yaml");
const fs = require("fs-extra");
const listed_item = ref({});
const I_value = ref();
var read_timeout = 0;
var chaoshitime = null;
const PWM = ref();
const using = ref(true);
const qiya = ref("0");
const firstzhenkong = 3;
const secshenkong = ref(0.004);
var temp_sign = 0x00;
var send_count = 0;
var send_text = ref("空闲中");
var send_zhiling = ref("无指令");
var switched_status = ref("");
const marks = ref({
  0: { label: createVNode("strong", {}, "0A"), style: { color: "#fff" } },
  1: { label: createVNode("strong", {}, "8A"), style: { color: "#fff" } },
  2: { label: createVNode("strong", {}, "9A"), style: { color: "#fff" } },
  3: { label: createVNode("strong", {}, "10A"), style: { color: "#fff" } },
  4: { label: createVNode("strong", {}, "11A"), style: { color: "#fff" } },
  5: { label: createVNode("strong", {}, "12A"), style: { color: "#fff" } },
  6: { label: createVNode("strong", {}, "13A"), style: { color: "#fff" } },
  7: { label: createVNode("strong", {}, "14A"), style: { color: "#fff" } },
  8: { label: createVNode("strong", {}, "15A"), style: { color: "#fff" } },
  9: { label: createVNode("strong", {}, "16A"), style: { color: "#fff" } },
  10: { label: createVNode("strong", {}, "17A"), style: { color: "#0db" } },
  11: { label: createVNode("strong", {}, "18A"), style: { color: "#0db" } },
  12: { label: createVNode("strong", {}, "19A"), style: { color: "#0db" } },
  13: { label: createVNode("strong", {}, "20A"), style: { color: "#f50" } },
  14: { label: createVNode("strong", {}, "21A"), style: { color: "#f50" } },
  15: { label: createVNode("strong", {}, "22A"), style: { color: "#f50" } },
  16: { label: createVNode("strong", {}, "23A"), style: { color: "#f50" } },
  17: { label: createVNode("strong", {}, "24A"), style: { color: "#f50" } },
  18: { label: createVNode("strong", {}, "25A"), style: { color: "#f50" } },
  19: { label: createVNode("strong", {}, "26A"), style: { color: "#f50" } },
  20: { label: createVNode("strong", {}, "27A"), style: { color: "#f50" } },
});
const select_set = ref([]);
var continue_update = true;
var temp_zhiling = "";
const automatic_start_icon = ref();
const resMap = yaml.load(
  fs.readFileSync("resources/communications/res_communication.yaml"),
  "utf8"
);
const address = ref(16);
let R_result = [];
var nowdata = ref("0");
var nowdata2 = ref(0);
const test_data = [
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
];
let worktime2 = ["00:00", "00:01", "00:02", "00:03", "00:04", "00:05"];
let workdata2 = [0, 1, 2, 3, 4];
let worktime = [
  "00:00",
  "00:01",
  "00:02",
  "00:03",
  "00:04",
  "00:05",
  "00:06",
  "00:07",
  "00:08",
  "00:09",
];
let workdata = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
let datalist = reactive({ worktime, workdata });
let datalist2 = reactive({ worktime2, workdata2 });
//  打开串口方法
async function openPort(isOpen, bps, portname) {
  // 串口操作--------获取串口信息
  var serialport = require("serialport");
  //  设置打开串口参数
  port = new serialport(
    portname,
    {
      baudRate: bps,
      dataBits: 8,
      autoOpen: false,
    },
    false
  );
  port.open((error) => {
    if (error) {
      message.error("控制串口打开失败!");
      insert_error("控制串口打开失败!");
      isOpen = false;
      console.log("打开端口" + "错误：" + error);
    } else {
      message.success("控制串口开启!");
      console.log("打开端口成功，正在监听数据中");
      isOpen = true;
    }
  });
  //  监听数据
  port.on("data", (data) => {
    if (data.length === 32) {
      let tempData = decryption(data);
      for (let i = 0; i < 25; i++) {
        hexData[i] = tempData[i + 4];
      }
    } else {
      let cunchudata = [];
      for (let i = 0; i < data.length; i++) {
        cunchudata.push(data[i]);
      }
      if (cunchudata.length === 32) {
        let tempData = decryption(cunchudata);
        for (let i = 0; i < 25; i++) {
          hexData[i] = tempData[i + 4];
        }
      }
    }
    // console.log("sendlevel:" + sendlevel);
    // console.log("read_timeout:" + read_timeout);
    // console.log("timer:" + chaoshitime);
    read_port(hexData, level_get);
  });
}

//  写入数据方法
async function writeport(writeData) {
  // console.log("write data:" + writeData);
  hexData = [];
  encryption(writeData);

  port.write(writeData, function(err) {
    if (err) {
      console.log(err);
      return console.log("Error on write: ", err.message);
    }
    port.drain(function() {
      read_timeout = 1;
      send_text.value = "已发送";
      chaoshitime = setTimeout(() => {
        send_text.value = "超时重发";
        send_count++;
        // console.log("send_count22:" + send_count);
        // console.log("temp_sign22:" + temp_sign);
        datapause(temp_zhiling[4], temp_zhiling, send_count);
      }, 500);
    });
  });
}
async function openPort_heating(isOpen, bps, portname) {
  // 串口操作--------获取串口信息
  var serialport = require("serialport");
  //  设置打开串口参数
  port_heating = new serialport(
    portname,
    {
      baudRate: bps,
      dataBits: 8,
      autoOpen: false,
    },
    false
  );
  // 打开串口并提示
  port_heating.open((error) => {
    if (error) {
      message.error("加热串口打开失败!");
      insert_error("加热串口打开失败!");
      isOpen = false;
      console.log("打开端口" + "错误：" + error);
    } else {
      message.success("加热串口开启!");
      console.log("打开端口成功，正在监听数据中");
      isOpen = true;
    }
  });
  //  监听数据
  port_heating.on("data", (data) => {
    if (data.length === 6) {
      let tempData = data;
      for (let i = 0; i < 6; i++) {
        hexData_heating[i] = tempData[i];
      }
    } else {
      let cunchudata = [];
      for (let i = 0; i < data.length; i++) {
        cunchudata.push(data[i]);
      }
      if (cunchudata.length === 6) {
        let tempData = cunchudata;
        for (let i = 0; i < 6; i++) {
          hexData_heating[i] = tempData[i];
        }
      }
    }
    read_port_heating(hexData_heating);
  });
}
async function writeport_heating(writeData) {
  let sumcheck = 0x00;
  writeData.forEach((val) => {
    if (val !== 0x5a && val !== 0xa5) {
      sumcheck = sumcheck + val;
    }
  });
  if (sumcheck > 256) {
    sumcheck = sumcheck - 256;
  }
  writeData[4] = sumcheck;
  console.log("write_heating data:" + writeData);
  hexData_heating = [];

  port_heating.write(writeData, function(err) {
    if (err) {
      console.log(err);
      return console.log("Error on write: ", err.message);
    }
    port_heating.drain(function() {
      // read_timeout = 1;
      send_text.value = "已发送";
    });
  });
}
async function openPort_fenzi(isOpen, bps, portname) {
  // 串口操作--------获取串口信息
  var serialport = require("serialport");
  //  设置打开串口参数
  port_fenzi = new serialport(
    portname,
    {
      baudRate: bps,
      dataBits: 8,
      autoOpen: false,
    },
    false
  );
  // 打开串口并提示
  port_fenzi.open((error) => {
    if (error) {
      message.error("分子泵串口打开失败!");
      insert_error("分子泵串口打开失败!");
      isOpen = false;
      console.log("打开端口" + "错误：" + error);
    } else {
      message.success("分子泵串口开启!");
      console.log("打开端口成功，正在监听数据中");
      isOpen = true;
    }
  });
  //  监听数据
  port_fenzi.on("data", (data) => {
    console.log("fnezidata:" + data.toString);
    if (data.length === 8) {
      let tempData = data;
      for (let i = 0; i < 8; i++) {
        hexData_fenzi[i] = tempData[i];
      }
    } else {
      let cunchudata = [];
      for (let i = 0; i < data.length; i++) {
        cunchudata.push(data[i]);
      }
      if (cunchudata.length === 8) {
        let tempData = cunchudata;
        for (let i = 0; i < 8; i++) {
          hexData_fenzi[i] = tempData[i];
        }
      }
    }
    read_port_fenzi(hexData_fenzi);
  });
}
function writeport_fenzi(data) {
  port_fenzi.write(data, function(err) {
    if (err) {
      console.log(err);
      return console.log("分子泵 Error on write: ", err.message);
    }
  });
}
//  关闭控制串口
function ClosePort(isOpen, portname) {
  if (isOpen) {
    port.close((err) => {
      console.log(err);
      if (!err) {
        message.success("控制串口关闭成功!");
        isOpen = false;
      } else {
        message.success("控制串口已经关闭!");
        isOpen = false;
      }
    });
  } else {
    openPort(isOpen, 19200, portname);
  }
}
//  关闭加热串口
function CloseHeatingPort(isOpen, portname) {
  if (isOpen) {
    //   endTest();
    port_heating.close((err) => {
      console.log(err);
      if (!err) {
        message.success("加热串口关闭成功!");
        isOpen = false;
      } else {
        message.success("加热串口已经关闭!");
        isOpen = false;
      }
    });
  } else {
    openPort_heating(isOpen, 19200, portname);
  }
}
//  关闭分子串口
function CloseFenziPort(isOpen, portname) {
  if (isOpen) {
    port_fenzi.close((err) => {
      console.log(err);
      if (!err) {
        message.success("分子泵串口关闭成功!");
        isOpen = false;
      } else {
        message.success("分子泵串口已经关闭!");
        isOpen = false;
      }
    });
  } else {
    openPort_fenzi(isOpen, 9600, portname);
  }
}
// 插入电流
function insert_dataI(data) {
  db.serialize(() => {
    db.run(
      "insert into workdataI values(null,?,?);",
      datetime(),
      data,
      () => {}
    );
  });
}
// 插入真空度
function insert_dataV(data) {
  db.serialize(() => {
    db.run(
      "insert into workdataV values(null,?,?);",
      datetime(),
      data,
      () => {}
    );
  });
}
// 数据渲染
function Render1(data1) {
  nowdata.value = data1;
  datalist.worktime.shift();
  datalist.workdata.shift();
  datalist.workdata.push(parseFloat(data1));
  datalist.worktime.push(datetime());
  (customObject.chartOption1.series.data = datalist.workdata),
    (customObject.chartOption1.xAxis.data = datalist.worktime);
}
// 数据渲染
function Render2(data2) {
  nowdata2.value = data2;
  datalist2.worktime2.shift();
  datalist2.workdata2.shift();
  datalist2.workdata2.push(data2);
  datalist2.worktime2.push(datetime());
  (customObject.chartOption2.series.data = datalist2.workdata2),
    (customObject.chartOption2.xAxis.data = datalist2.worktime2);
}
// 函数图组件
const customObject = reactive({
  chartOption1: {
    xAxis: {
      type: "category",
      data: ["00:00", "00:01", "00:02", "00:03", "00:04"],
    },
    yAxis: {
      // type: 'value',
      // boundaryGap: ['0%', '100%'],
      // splitLine: {
      //   show: true
      // }
      type: "log", //'log' 是对数轴。适用于对数数据
      min: 0.0001, //从几开始
      logBase: 10, //增加的倍数
      axisPointer: {
        snap: true,
      },
    },
    series: {
      data: [0, 0, 0, 0, 0],
      type: "line",
    },
  },
  chartOption2: {
    xAxis: {
      type: "category",
      data: ["00:00", "00:01", "00:02", "00:03", "00:04"],
    },
    yAxis: {
      type: "value",
      boundaryGap: ["0%", "100%"],
      splitLine: {
        show: true,
      },
    },
    series: {
      data: [0, 0, 0, 0, 0],
      type: "line",
    },
  },
});
// 器件图片（未选中）
const img = reactive([
  {
    imgurl: require("../assets/machine/泵.png"),
    classlist: "beng1",
    title: "机械泵",
  },
  {
    imgurl: require("../assets/machine/风扇.png"),
    classlist: "fengshan",
    title: "分子泵",
  },
  {
    imgurl: require("../assets/machine/放气阀.png"),
    classlist: "fangqi",
    title: "放气阀",
  },
  {
    imgurl: require("../assets/machine/上预抽阀.png"),
    classlist: "fa1",
    title: "上预抽阀",
  },
  {
    imgurl: require("../assets/machine/下预抽阀.png"),
    classlist: "fa2",
    title: "下预抽阀",
  },
  {
    imgurl: require("../assets/machine/主阀.png"),
    classlist: "fa3",
    title: "主阀",
  },
]);
// 器件图片（选中）
const img_render = reactive([
  {
    imgurl: require("../assets/machine/pie1.png"),
    classlist: "pie1",
    title: "管道1",
  },
  {
    imgurl: require("../assets/machine/分子泵.png"),
    classlist: "beng2",
    title: "分子泵管道",
  },
  {
    imgurl: require("../assets/machine/上管.png"),
    classlist: "pie2",
    title: "管道2",
  },
  {
    imgurl: require("../assets/machine/工作腔.png"),
    classlist: "zhenkongshi",
    title: "工作腔",
  },
  {
    imgurl: require("../assets/machine/气压计.png"),
    classlist: "qiya1",
    title: "气压计",
  },
  {
    imgurl: require("../assets/machine/气压计.png"),
    classlist: "qiya2",
    title: "气压计",
  },
  {
    imgurl: require("../assets/machine/上管1.png"),
    classlist: "pie3",
    title: "管道3",
  },
  {
    imgurl: require("../assets/machine/上管2.png"),
    classlist: "pie4",
    title: "管道4",
  },
]);
// 器件列表
const select_res = ref([
  { statusid: 1, statusname: "电源", status: "OFF" },
  { statusid: 2, statusname: "机械泵", status: "OFF" },
  { statusid: 3, statusname: "主阀", status: "OFF" },
  { statusid: 4, statusname: "下预抽阀", status: "OFF" },
  { statusid: 5, statusname: "上预抽阀", status: "OFF" },
  { statusid: 6, statusname: "放气阀", status: "OFF" },
  { statusid: 7, statusname: "分子泵", status: "OFF" },
  { statusid: 8, statusname: "手动", status: "OFF" },
  { statusid: 9, statusname: "电流", status: "OFF" },
  { statusid: 10, statusname: "蜂鸣器", status: "OFF" },
]);
// 时间获取
function this_runtime() {
  now = Date.parse(datetime());
  if (select_res.value[0].status === "ON") {
    select_log();
    runtime.value = formatDuring(now - last);
    if (runtime.value == "NaN:NaN:NaN") {
      runtime.value = formatDuring(0);
    }
  } else runtime.value = formatDuring(0);
}
// 日期格式化
function formatDuring(mss) {
  var hours = parseInt(mss / (1000 * 60 * 60));
  var result_h = hours < 10 ? "0" + hours : hours;
  var minutes = parseInt((mss % (1000 * 60 * 60)) / (1000 * 60));
  var result_m = minutes < 10 ? "0" + minutes : minutes;
  var seconds = (mss % (1000 * 60)) / 1000;
  var result_s = seconds < 10 ? "0" + seconds : seconds;
  return result_h + ":" + result_m + ":" + result_s;
}
// 电源启动
const ChangeStatus = () => {
  askstatus();
  if (start.value == "已关闭") {
    start.value = "已启动";
    start_text.value = "关闭";
    update_status("ON", "电源");
    insert_log("启动程序");
    message.success("启动程序");
  } else if (start.value == "已切断") {
    message.info(
      "检测到设备状态异常，如已修复，请重新连接后启动，如未修复，请联系技术人员"
    );
  } else if (start.value == "已启动") {
    start.value = "已关闭";
    start_text.value = "启动";
    automatic_stop();
    update_status("OFF", "电源");
    insert_log("关闭程序");
    message.success("关闭程序");
  }
};
// 手/自动模式切换
const Changemode = () => {
  if (mode.value == "手动模式") {
    mode_2.value = "切换为手动";
    mode.value = "自动模式";
    update_status("OFF", "手动");
    message.warning("操作模式已切换为自动模式");
    insert_log("操作模式已切换为自动模式");
  } else if (mode.value == "自动模式") {
    update_status("ON", "手动");
    mode.value = "手动模式";
    mode_2.value = "切换为自动";
    message.warning("操作模式已切换为手动模式");
    insert_log("操作模式已切换为手动模式");
  }
};
// 电流开关
const Changedianliu = () => {
  if (select_res.value[8].status == "ON") {
    if (
      select_res.value[0].status == "ON" &&
      select_res.value[7].status == "OFF"
    ) {
      using.value = false;
      automatic_select(9);
    } else {
      onAfterChange(0);
      startI(0);
    }
  } else {
    startI(1);
  }
  select_all();
};
const showModal1 = () => {
  visible1.value = true;
};
const hideModal1 = () => {
  ChangeStatus();
  visible1.value = false;
};
const showModal2 = () => {
  visible2.value = true;
};
const hideModal2 = () => {
  Changemode();
  visible2.value = false;
};
const showModal3 = () => {
  visible3.value = true;
  const close_data = [0x5a, 0x66, 0x00, 0x00, 0x00, 0xa5];
  writeport_heating(close_data);
};
const hideModal3 = () => {
  Changedianliu();
  visible3.value = false;
};
const heatingreset = () => {
  visible4.value = false;
  const reset_data = [0x5a, 0x66, 0x06, 0xee, 0x00, 0xa5];
  writeport_heating(reset_data);
};
const heatingerror = () => {
  message.error("加热模块短路", 5);
  insert_error("加热模块短路");
  visible4.value = true;
  startI(0);
};
const warningclose = () => {
  let zhiling_str = main("设置输出", "输出6", "CLOSE", "空", test_data, 0x00);
  sendlevel = 1;
  datapause(zhiling_str[4], zhiling_str, send_count);
  closewarning.value = "openwarning";
};

// 日志初始化
function select_log() {
  db.serialize(() => {
    db.all(
      "select * from log where Log='启动程序' order by Logid desc ;",
      (err, rows) => {
        if (err) {
          message.error("数据库查询失败,请重启程序");
          insert_error("数据库查询失败,请重启程序");
        } else if (rows.length > 0) {
          last = Date.parse(rows[0].Logtime);
        }
      }
    );
  });
}
// 控制器件更新
function select_all() {
  timer.value = datetime();
  if (select_res.value[0].status === "ON") {
    start.value = "已启动";
    start_text.value = "关闭";
  } else if (select_res.value[0].status === "OFF") {
    start.value = "已关闭";
    start_text.value = "启动";
  }
  if (select_res.value[7].status == "ON") {
    mode.value = "手动模式";
    mode_2.value = "切换为自动";
  } else {
    mode.value = "自动模式";
    mode_2.value = "切换为手动";
  }
  if (select_res.value[8].status == "ON") {
    dianliu_status2.value = "停止加热";
    dianliu_status.value = "开始加热";
  } else {
    dianliu_status2.value = "开始加热";
    dianliu_status.value = "停止加热";
  }
}

// const emits = defineEmits(['myqiya', 'mydianliu']);
// 分子泵命令拼接
function core_cmd(address, cmd, R_result) {
  let cmd_map = yaml.load(
    fs.readFileSync("resources/communications/req_core.yaml"),
    "utf8"
  );
  let cmd_str = cmd_map[cmd];
  // console.log("cmd_str" + cmd_str);
  cmd_str[0] = address;
  for (let i = 0; i < cmd_str.length; i++) {
    R_result.push(cmd_str[i]);
  }
}
// crc校验
function crc_check(data) {
  var CRC16 = function(data) {
    var len = data.length;
    if (len > 0) {
      var crc = 0xffff;
      for (var i = 0; i < len; i++) {
        crc = crc ^ data[i];
        for (var j = 0; j < 8; j++) {
          crc = (crc & 1) != 0 ? (crc >> 1) ^ 0xa001 : crc >> 1;
        }
      }
      // console.log("crcrc::" + crc)
      var hi = (crc & 0xff00) >> 8; //高位置
      var lo = crc & 0x00ff; //低位置
      return [lo, hi];
    }
    return [0, 0];
  };
  let tempdata = CRC16(data);
  data.push(tempdata[0]);
  data.push(tempdata[1]);
  return data;
}
// 读取分子泵串口
function read_port_fenzi(data) {
  console.log("分子data：" + data);
  if (data.length == 0) {
    if (data[5] == 0x08) {
      startbeng2();
      update_status("ON", "分子泵");
    } else if (data[5] == 0x03) {
      closebeng2();
      update_status("OFF", "分子泵");
    }
  } else {
    if (data[5] == 0x08) {
      startbeng2();
      update_status("ON", "分子泵");
    } else if (data[5] == 0x03) {
      closebeng2();
      update_status("OFF", "分子泵");
    } else {
    }
  }
}
// 读取加热串口
async function read_port_heating(data) {
  if (
    data[4] == data[1] + data[2] + data[3] ||
    data[4] == data[1] + data[2] + data[3] - 256
  ) {
    if (data[0] == 0x5a && data[5] == 0xa5) {
      switch (data[2]) {
        case 0x00:
          break;
        case 0x01:
          if (data[3] == 0xee) {
            heatingerror();
          } else {
            Render2(data[3]);
            insert_dataI(data[3]);
          }
          break;
        case 0x02:
          // message.success("设置电流为：" + data[3] + "A");
          break;
        case 0x03:
          console.log("P：" + data[3]);
          break;
        case 0x04:
          console.log("I：" + data[3]);
          break;
        case 0x05:
          console.log("D：" + data[3]);
          break;
        case 0x06:
          if (data[3] == 0xee) {
            visible4.value = false;
            message.success("短路恢复");
            insert_log("加热部分，短路已恢复");
          } else {
            visible4.value = false;
            insert_error("未知" + data[3]);
            // message.error("短路恢复失败");
            insert_error("加热部分恢复失败");
          }
          break;
      }
    }
  }
}
// 读取控制串口
async function read_port(command, level_get) {
  // console.log("command:" + command);
  if (read_timeout == 0) {
    if (chaoshitime != null) {
      clearTimeout(chaoshitime);
    }
  } else {
    if (command.length != 25) {
      temp_sign = 0x00;
      send_count = 0;
      temp_zhiling = [];
      read_timeout = 0;
      clearTimeout(chaoshitime);
      return level_get();
    } else {
      if ((temp_sign | 0x80) == command[0]) {
        read_timeout = 0;
        if (chaoshitime != null) {
          clearTimeout(chaoshitime);
        }
        send_text.value = "已接受";
        send_count = 0;
        temp_sign = 0x00;
        switch (command[0]) {
          case 0x9e:
            if (command[3] == 0x7e) {
              // console.log("7E");
            }
            break;
          case 0xa1:
            if (command[3] == 0x7e) {
              let arr = [];
              while (true) {
                arr.unshift(command[5] % 2); //将余数依次前放数组里
                command[5] = parseInt(command[5] / 2);
                if (command[5] == 0) {
                  //除数为0时退出循环
                  sendlevel = 1;
                  break;
                }
              }
              arr.reverse();
              for (let i = 0; i < arr.length; i++) {
                if (arr[i] == 1) {
                  switch (i) {
                    case 0:
                      update_status("ON", "机械泵");
                      startbeng1();
                      sendlevel = 1;
                      break;
                    case 1:
                      sendlevel = 1;
                      break;
                    case 2:
                      update_status("ON", "放气阀");
                      startfangqi();
                      sendlevel = 1;
                      break;
                    case 3:
                      update_status("ON", "下预抽阀");
                      startfa2();
                      sendlevel = 1;
                      break;
                    case 4:
                      update_status("ON", "上预抽阀");
                      startfa1();
                      sendlevel = 1;
                      break;
                    case 5:
                      update_status("ON", "主阀");
                      startfa3();
                      sendlevel = 1;
                      break;
                    case 6:
                      update_status("ON", "蜂鸣器");
                      closewarning.value = "closewarning";
                      sendlevel = 1;
                      break;
                    case 7:
                      update_status("ON", "电流");
                      dianliu_status2.value == "停止加热";
                      sendlevel = 1;
                      break;
                  }
                }
              }
            } else {
              sendlevel = 1;
              break;
            }
            sendlevel = 1;
            break;
          case 0xa2:
            if (command[3] == 0x7e) {
              switch (command[1]) {
                case 0:
                  if (command[2] == 0x01) {
                    // startbeng1()
                    update_status("ON", "机械泵");
                  } else {
                    // closebeng1()
                    update_status("OFF", "机械泵");
                  }
                  sendlevel = 1;
                  break;
                case 1:
                  sendlevel = 1;
                  break;
                case 2:
                  if (command[2] == 0x01) {
                    // startfangqi()
                    update_status("ON", "放气阀");
                  } else {
                    // closefangqi()
                    update_status("OFF", "放气阀");
                  }
                  sendlevel = 1;
                  break;
                case 3:
                  if (command[2] == 0x01) {
                    // startfa2()
                    update_status("ON", "下预抽阀");
                  } else {
                    // closefa2()
                    update_status("OFF", "下预抽阀");
                  }
                  sendlevel = 1;
                  break;
                case 4:
                  if (command[2] == 0x01) {
                    // startfa1()
                    update_status("ON", "上预抽阀");
                  } else {
                    // closefa1()
                    update_status("OFF", "上预抽阀");
                  }
                  sendlevel = 1;
                  break;
                case 5:
                  if (command[2] == 0x01) {
                    // startfa3()
                    update_status("ON", "主阀");
                    zhufa.value = true;
                  } else {
                    // closefa3()
                    update_status("OFF", "主阀");
                    zhufa.value = false;
                  }
                  sendlevel = 1;
                  break;
                case 6:
                  if (command[2] == 0x01) {
                    update_status("ON", "蜂鸣器");
                    closewarning.value = "closewarning";
                  } else {
                    update_status("OFF", "蜂鸣器");
                    closewarning.value = "openwarning";
                  }
                  sendlevel = 1;
                  break;
                case 7:
                  if (command[2] == 0x01) {
                    update_status("ON", "电流");
                    message.success("加热电流已开启");
                  } else {
                    update_status("OFF", "电流");
                    message.success("加热电流已关闭");
                  }
                  sendlevel = 1;
                  break;
                case 0xff:
                  update_status("OFF", "机械泵");
                  update_status("OFF", "放气阀");
                  update_status("OFF", "下预抽阀");
                  update_status("OFF", "上预抽阀");
                  update_status("OFF", "主阀");
                  update_status("OFF", "电流");
                  update_status("OFF", "蜂鸣器");
              }
              sendlevel = 1;
              break;
            } else {
              message.error("错误信息:" + resMap[command[3]]);
              insert_error("错误信息:" + resMap[command[3]]);
              sendlevel = 1;
              break;
            }
          case 0xa8:
            if (command[3] == 0x7e) {
              if (command[1] == 0x01) {
                message.success("设置百分比为：" + command[2]);
              } else {
                PWM.value = command[2];
              }
              sendlevel = 1;
              break;
            } else {
              message.error("错误信息" + resMap[command[3]]);
              insert_error("错误信息:" + resMap[command[3]]);
              sendlevel = 1;
              break;
            }
          case 0xa9:
            break;
          case 0xaa:
            let zhengshu = [command[4]];
            let xiaoshu = [command[5]];
            let zhishu = [command[6], command[7]];
            let buf1 = Buffer.from(zhengshu);
            let buf2 = Buffer.from(xiaoshu);
            let buf3 = Buffer.from(zhishu);
            sendlevel = 1;
            if (command[3] == 0x7e) {
              let Vacuum =
                buf1.toString("ascii") +
                "." +
                buf2.toString("ascii") +
                "E" +
                buf3.toString("ascii");
              qiya.value = Vacuum;
              Render1(qiya.value);
              insert_dataV(parseFloat(qiya.value));
            } else {
              qiya.value = "unknown";
            }
            if (qiya.value < secshenkong.value) {
              zhenkongresult.value = "zhenkongresult";
            } else {
              zhenkongqueren();
            }
            break;
        }
        send_text.value = "空闲中";
        control();
        level_get();
      } else {
        // chaoshitime = setTimeout(() => {
        //   send_text.value = "超时重发";
        //   send_count++;
        //   datapause(temp_zhiling[4], temp_zhiling, send_count);
        // }, 500);
        return;
      }
    }
  }
}
// 日志
function insert_log(data) {
  db.serialize(() => {
    db.run("insert into log values(null,'info',?,?);", datetime(), data, () => {
      // console.log("insert log:" + data + " success");
    });
  });
}
function insert_error(data) {
  db.serialize(() => {
    db.run(
      "insert into log values(null,'error',?,?);",
      datetime(),
      data,
      () => {
        // console.log("insert log:" + data + " success");
      }
    );
  });
}
// 更新器件状态
function update_status(data, name) {
  if (continue_update == true) {
    for (let i = 0; i < select_res.value.length; i++) {
      if (select_res.value[i].statusname == name) {
        select_res.value[i].status = data;
        insert_log("手动模式：" + name + ":" + data);
        // message.success(name + ":" + data)
      } else {
        // message.error("未改变")
      }
    }
  } else {
  }
}
// 控制命令分级
function level_get() {
  if (sendlevel == 1) {
    return getdata1();
  } else {
    setTimeout(() => {
      return getdata1();
    }, 500);
  }
}

function select_setting() {
  const pid = ref([]);
  db.serialize(() => {
    db.all("select * from production where p_status= 1;", (err, res) => {
      if (err) {
        console.log(err);
      } else {
        for (let i = 0; i < res.length; i++) {
          pid.value[i] = res[i].id;
        }
      }
      // console.log(pid.value);
    });
    db.all("select * from setting order by p_id", (err, res) => {
      if (err) {
        console.log(err);
      } else {
        for(let k=0;k<pid.value.length;k++){
        for (let i = 0; i < res.length; i++) {
          if (res[i].p_id == pid.value[k]) {
            select_set.value[i] = res[i];
          }     
        }
      }
      // console.log(select_set.value);
    }
    });
  });
}
function download_status() {
  db.serialize(() => {
    db.all("select * from status;", (err, res) => {
      if (err) {
        console.log(err);
      } else {
        for (let i = 0; i < res.length; i++) {
          select_res.value[i].status = res[i].status;
        }
      }
    });
  });
}
function upload_status() {
  for (let i = 0; i < select_res.value.length; i++) {
    db.serialize(() => {
      db.run(
        "update status set status=? where statusname=?;",
        select_res.value[i].status,
        select_res.value[i].statusname,
        () => {}
      );
    });
  }
}
// 控制命令响应等待
async function datapause(prarm, zhiling, send_count) {
  if (temp_sign == 0x00) {
    temp_zhiling = JSON.parse(JSON.stringify(zhiling));
    if (prarm == 0x22) {
      send_zhiling.value = "控制指令";
      sendlevel = 2;
    }
    if (prarm == 0x2a) {
      send_zhiling.value = "读取真空";
      sendlevel = 1;
    }
    temp_sign = cloneDeep(prarm);
    if (send_count == 0) {
      writeport(zhiling);
    } else if (send_count < 4) {
      retry(prarm, zhiling, send_count);
    } else {
      send_text.value = "发送失败，请重试";
      console.log("失败");
      temp_sign = 0x00;
      send_count = 0;
      temp_zhiling = [];
      read_timeout = 0;
      clearTimeout(chaoshitime);
    }
  } else {
    temp_sign = 0x00;
    send_count = 0;
    temp_zhiling = [];
    read_timeout = 0;
    clearTimeout(chaoshitime);
    sendlevel = 1;
    datapause(prarm, zhiling, send_count);
  }
}
// 控制命令重发
async function retry(prarm, zhiling, send_count) {
  temp_zhiling = JSON.parse(JSON.stringify(zhiling));
  if (prarm == 0x22) {
    send_zhiling.value = "控制指令";
    sendlevel = 2;
  }
  if (prarm == 0x2a) {
    send_zhiling.value = "读取真空";
    sendlevel = 1;
  }
  temp_sign = prarm;
  setTimeout(() => {
    writeport(zhiling);
    send_text.value = "第" + send_count + "次重发";
  }, 100);
}
const visble_m = ref(false);
const hideModal = (item) => {
  for (let i = 0; i < select_res.value.length; i++) {
    if (item.title == select_res.value[i].statusname) {
      if (select_res.value[i].status === "OFF") {
        switched_status.value == "开启";
        switchstatus(item);
        visble_m.value = false;
      } else {
        switched_status.value == "关闭";
        switchstatus(item);
        visble_m.value = false;
      }
      break;
    }
  }
};
const showModal = (item) => {
  if (select_res.value[7].status === "OFF") {
    insert_log("自动模式，无法操作");
    message.error("自动模式，无法操作");
    insert_error("自动模式强行操作");
  } else {
    visble_m.value = true;
    listed_item.value = item;
  }
};
const formatter = (value) => {
  if (value == 0) {
    return `${value}`;
  } else {
    return `${value + 7}`;
  }
};
function zhenkongqueren() {
  zhenkongresult.value = "zhenkongunresult";
}
function Continue() {
  if (select_res.value[8].status === "OFF") {
    automatic_select(12);
    Continueto.value = "unContinueto";
  } else {
    message.error("请先停止加热");
  }
}

function onAfterChange(I_value) {
  if (select_res.value[8].status === "ON") {
    if (I_value == 0) {
      const test_data = [0x5a, 0x66, 0x02, I_value, 0x00, 0xa5];
      writeport_heating(test_data);
    } else {
      const test_data = [0x5a, 0x66, 0x02, I_value + 7, 0x00, 0xa5];
      writeport_heating(test_data);
    }
  } else {
    message.error("请先开启加热");
    insert_error("加热未开启");
  }
}

function switchstatus(item) {
  if (select_res.value[0].status === "OFF") {
    message.error("未启动程序，请先启动");
    insert_error("未启动程序");
  } else {
    switch (item.classlist) {
      case "beng1":
        if (select_res.value[1].status === "ON") {
          let zhiling_str = main(
            "设置输出",
            "输出0",
            "CLOSE",
            "空",
            test_data,
            0x00
          );
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        if (select_res.value[1].status === "OFF") {
          let zhiling_str = main(
            "设置输出",
            "输出0",
            "OPEN",
            "空",
            test_data,
            0x00
          );
          // switched_status.value='开启'
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        break;
      case "fengshan":
        if (select_res.value[6].status === "OFF") {
          // switched_status.value='开启'
          R_result = [];
          core_cmd(address.value, "运行", R_result);
          crc_check(R_result);
          writeport_fenzi(R_result);
          // console.log('COM2运行：', R_result)
        }
        if (select_res.value[6].status === "ON") {
          // switched_status.value='关闭'
          R_result = [];
          core_cmd(address.value, "停止", R_result);
          crc_check(R_result);
          writeport_fenzi(R_result);
          // console.log('停止：', R_result)
        }
        break;
      case "fangqi":
        if (select_res.value[5].status === "ON") {
          // switched_status.value='关闭'
          let zhiling_str = main(
            "设置输出",
            "输出2",
            "CLOSE",
            "空",
            test_data,
            0x00
          );
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        if (select_res.value[5].status === "OFF") {
          // switched_status.value='开启'
          if (select_res.value[2].status === "ON") {
            message.error("主阀已开启，无法开启放气阀");
            insert_error("主阀开启时强行开启放气阀");
          } else {
            let zhiling_str = main(
              "设置输出",
              "输出2",
              "OPEN",
              "空",
              test_data,
              0x00
            );
            sendlevel = 1;
            datapause(zhiling_str[4], zhiling_str, send_count);
          }
        }
        break;
      case "fa2":
        if (select_res.value[3].status === "ON") {
          // switched_status.value='关闭'
          let zhiling_str = main(
            "设置输出",
            "输出3",
            "CLOSE",
            "空",
            test_data,
            0x00
          );
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        if (select_res.value[3].status === "OFF") {
          // switched_status.value='开启'
          if (select_res.value[4].status === "ON") {
            message.error("上预抽阀已开启，无法开启下预抽阀");
            insert_error("上预抽阀开启时强行开启下预抽阀");
          } else {
            let zhiling_str = main(
              "设置输出",
              "输出3",
              "OPEN",
              "空",
              test_data,
              0x00
            );
            sendlevel = 1;
            datapause(zhiling_str[4], zhiling_str, send_count);
          }
        }
        break;
      case "fa1":
        if (select_res.value[4].status === "ON") {
          // switched_status.value='关闭'
          let zhiling_str = main(
            "设置输出",
            "输出4",
            "CLOSE",
            "空",
            test_data,
            0x00
          );
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        if (select_res.value[4].status === "OFF") {
          // switched_status.value='开启'
          if (select_res.value[3].status === "ON") {
            message.error("下预抽阀已开启，无法开启上预抽阀");
            insert_error("下预抽阀开启时强行开启上预抽阀");
          } else {
            let zhiling_str = main(
              "设置输出",
              "输出4",
              "OPEN",
              "空",
              test_data,
              0x00
            );
            sendlevel = 1;
            datapause(zhiling_str[4], zhiling_str, send_count);
          }
        }
        break;
      case "fa3":
        if (select_res.value[2].status === "ON") {
          // switched_status.value='关闭'
          let zhiling_str = main(
            "设置输出",
            "输出5",
            "CLOSE",
            "空",
            test_data,
            0x00
          );
          sendlevel = 1;
          datapause(zhiling_str[4], zhiling_str, send_count);
        }
        if (select_res.value[2].status === "OFF") {
          // switched_status.value='开启'
          if (select_res.value[5].status === "ON") {
            message.error("主阀已开启，无法开启放气阀");
            insert_error("主阀开启时强行开启放气阀");
          } else {
            let zhiling_str = main(
              "设置输出",
              "输出5",
              "OPEN",
              "空",
              test_data,
              0x00
            );
            sendlevel = 1;
            datapause(zhiling_str[4], zhiling_str, send_count);
          }
        }
        break;
      case "pie1":
        message.info("非可控部件");
        break;
      case "pie2":
        message.info("非可控部件");
        break;
      case "zhenkongshi":
        message.info("非可控部件,请使用右侧电流滑块控制");
        break;
      case "qiya1":
        message.info("非可控部件，仅供读数");
        break;
      case "qiya2":
        message.info("非可控部件，仅供读数");
        break;
      case "beng2":
        message.info("非可控部件，仅供读数");
        break;
    }
  }
}
var automaticTimer;
var heatingTimer;
var heatingInteralTimer;
const zhufa = ref(false);
function automatic_select(flag) {
  // if (port.isOpen && port_heating.isOpen && port_heating.isOpen) {
    if(true){
    // message.success("自动模式运行", 10)
    if (qiya.value !== "unknown") {
      // if (automaticTimer == null) {
      automaticTimer = setTimeout(async () => {
        switch (flag) {
          case 1:
            if (select_res.value[1].status == "OFF") {
              // message.error("自动模式启动，真空度不足，机械泵启动");
              switchstatus(img[0]);
            }
            break;
          case 2:
            if (select_res.value[1].status == "OFF") {
              // message.error("自动模式启动，真空度不足，机械泵启动");
              switchstatus(img[0]);
            }
            if (select_res.value[4].status == "OFF") {
              switchstatus(img[3]);
              // 开上预抽
              // message.success("上预抽阀开启");
            }
            break;
          case 3:
            if (select_res.value[1].status === "OFF") {
              switchstatus(img[0]);
              // message.error("自动模式启动，真空度不足，机械泵启动");
            }
            if (select_res.value[4].status === "ON") {
              // 关上预抽
              switchstatus(img[3]);
              // message.success("上预抽阀关闭");
            }
            break;
          case 4:
            if (select_res.value[1].status == "OFF") {
              // message.error("自动模式启动，真空度不足，机械泵启动");
              switchstatus(img[0]);
            }
            if (select_res.value[3].status == "OFF") {
              // 开下预抽
              switchstatus(img[4]);
              // message.success("下预抽阀开启");
            }
            break;
          case 5:
            if (select_res.value[6].status == "OFF") {
              // 开分子泵
              switchstatus(img[1]);
              // message.success("分子泵开启");
            }
            break;
          case 6:
            if (select_res.value[2].status == "OFF") {
              // 开主阀
              switchstatus(img[5]);
              // message.success("主阀开启");
            }
            break;
          case 7:
            // 开电流
            if (select_res.value[8].status == "OFF") {
              if (
                select_res.value[0].status == "ON" &&
                select_res.value[7].status == "OFF"
              ) {
                startI(1);
              }
              // message.success("电流开启");
            }
            using.value = true;
            break;
          case 8:
            // 加热流程
            using.value = false;
            if (select_res.value[8].status == "ON") {
              if (
                select_res.value[0].status == "ON" &&
                select_res.value[7].status == "OFF"
              ) {
                if (select_set.value.length !== 0) {
                  for (let i = 0; i < select_set.value.length; i++) {
                    console.log("工序" + i);
                    if (i > 0) {
                      await ou(select_set.value[i - 1].Interval);
                      automatic_heat(select_set.value[i].setting_A);
                      await ou(select_set.value[i].setting_S);
                      automatic_heat(0);
                    } else {
                      await ou(0.1);
                      automatic_heat(select_set.value[i].setting_A);
                      await ou(select_set.value[i].setting_S);
                      automatic_heat(0);
                    }
                  }
                  message.success("工序完成，请放料！");
                  Continueto.value = "Continueto";
                  break;
                  // message.success("加热开启");
                } else {
                  message.error("请先设置加热工序");
                  break;
                }
              }
            }
          case 9:
            if (select_res.value[2].status == "ON") {
              // 关主阀
              switchstatus(img[5]);
              // message.success("主阀关闭");
            }
            break;
          case 10:
            if (zhufa.value == false) {
              if (select_res.value[5].status == "OFF") {
                // 开放气阀
                switchstatus(img[2]);
              }
              // message.success("放气阀开启");
            }
            break;
          case 11:
            // 关电流
            if (select_res.value[8].status == "ON") {
              if (
                select_res.value[0].status == "ON" &&
                select_res.value[7].status == "OFF"
              ) {
                onAfterChange(0);
                startI(0);
              }
            }
            break;
          case 12:
            if (select_res.value[5].status == "ON") {
              // 关放气阀
              switchstatus(img[2]);
              // message.success("放气阀关闭");
            }
            break;
          case 13:
            if (select_res.value[3].status == "ON") {
              // 关下预抽
              switchstatus(img[4]);
              // message.success("下预抽阀关闭");
            }
            break;
          case 14:
            if (select_res.value[6].status == "ON") {
              // 关分子泵
              switchstatus(img[1]);
              // message.success("分子泵关闭");
            }
            break;
          case 15:
            if (select_res.value[1].status == "ON") {
              message.error("机械泵关闭");
              switchstatus(img[0]);
            }
            break;
          default:
            automatic_start_icon.value = 0;
        }
      }, 3000);
      // } else {
      //   clearTimeout(automaticTimer);
      // }
      select_setting();
    }
  } else {
    message.error("设备不完整");
  }
}

function automatic_heat(i) {
  if (select_res.value[8].status === "ON") {
    const test_data = [0x5a, 0x66, 0x02, i, 0x00, 0xa5];
    writeport_heating(test_data);
  } else {
    message.error("请先开启加热");
    insert_error("加热未开启");
  }
}
function automatic_stop() {
  let zhiling_str = main("设置输出", "输出7", "CLOSE", "空", test_data, 0x00);
  sendlevel = 1;
  datapause(zhiling_str[4], zhiling_str, send_count);
  if (select_res.value[5].status == "ON") {
    // 关放气阀
    switchstatus(img[2]);
  }
  if (select_res.value[2].status == "ON") {
    // 关主阀
    switchstatus(img[5]);
  }
  if (select_res.value[6].status == "ON") {
    // 关分子泵
    setTimeout(() => {
      switchstatus(img[1]);
    }, 500);
  }
  setTimeout(() => {
    if (select_res.value[3].status == "ON") {
      // 关下预抽
      switchstatus(img[4]);
    }
  }, 500);
  if (select_res.value[1].status == "ON") {
    setTimeout(() => {
      switchstatus(img[0]);
    }, 2000);
  }
}
function startbeng1() {
  img[0].imgurl = require("../assets/machine/泵open.png");
  img_render[0].imgurl = require("../assets/machine/pie1open.png");
}
function closebeng1() {
  img[0].imgurl = require("../assets/machine/泵.png");
  img_render[0].imgurl = require("../assets/machine/pie1.png");
}
function startbeng2() {
  img[1].imgurl = require("../assets/machine/风扇open.png");
}
function closebeng2() {
  img[1].imgurl = require("../assets/machine/风扇.png");
}
function startfangqi() {
  img[2].imgurl = require("../assets/machine/放气阀open.png");
}
function closefangqi() {
  img[2].imgurl = require("../assets/machine/放气阀.png");
}
function startfa1() {
  img[3].imgurl = require("../assets/machine/上预抽阀open.png");
  img_render[2].imgurl = require("../assets/machine/上管open.png");
  img_render[7].imgurl = require("../assets/machine/上管2open.png");
}
function closefa1() {
  img[3].imgurl = require("../assets/machine/上预抽阀.png");
  img_render[2].imgurl = require("../assets/machine/上管.png");
  img_render[7].imgurl = require("../assets/machine/上管2.png");
}
function startfa2() {
  img[4].imgurl = require("../assets/machine/下预抽阀open.png");
  img_render[1].imgurl = require("../assets/machine/分子泵open.png");
}
function closefa2() {
  img[4].imgurl = require("../assets/machine/下预抽阀.png");
  img_render[1].imgurl = require("../assets/machine/分子泵.png");
}
function startfa3() {
  img[5].imgurl = require("../assets/machine/主阀open.png");
  img_render[1].imgurl = require("../assets/machine/分子泵open.png");
  img_render[2].imgurl = require("../assets/machine/上管open.png");
  img_render[6].imgurl = require("../assets/machine/上管1open.png");
}
function closefa3() {
  img[5].imgurl = require("../assets/machine/主阀.png");
  img_render[1].imgurl = require("../assets/machine/分子泵.png");
  img_render[6].imgurl = require("../assets/machine/上管1.png");
}
function run_error() {
  img[3].imgurl = require("../assets/machine/风扇error.png");
}
function startI(I) {
  if (I == 0) {
    let zhiling_str = main("设置输出", "输出7", "CLOSE", "空", test_data, 0x00);
    sendlevel = 1;
    datapause(zhiling_str[4], zhiling_str, send_count);
  } else {
    let zhiling_str = main("设置输出", "输出7", "OPEN", "空", test_data, 0x00);
    sendlevel = 1;
    datapause(zhiling_str[4], zhiling_str, send_count);
  }
}
function getdata1() {
  let zhiling_str = main("读取真空", "空", "空", "空", test_data, 0x00);
  sendlevel = 2;
  datapause(zhiling_str[4], zhiling_str, send_count);
}

async function control() {
  if (
    select_res.value[0].status === "ON" &&
    select_res.value[7].status === "OFF"
  ) {
    if (
      select_res.value[3].status == "ON" &&
      select_res.value[1].status == "ON" &&
      select_res.value[6].status == "ON" &&
      select_res.value[2].status == "OFF" &&
      select_res.value[8].status == "ON" &&
      select_res.value[5].status == "OFF"
    ) {
      automatic_select(11);
    }
    if (parseFloat(qiya.value) > firstzhenkong) {
      if (select_res.value[1].status == "OFF") {
        automatic_select(1);
      }
      if (
        select_res.value[4].status == "OFF" &&
        select_res.value[3].status == "OFF" &&
        select_res.value[5].status == "OFF"
      ) {
        automatic_select(2);
      }
      if (
        select_res.value[4].status == "OFF" &&
        select_res.value[3].status == "ON" &&
        select_res.value[5].status == "OFF"
      ) {
        automatic_select(13);
      }
    } else if (
      parseFloat(qiya.value) > secshenkong.value &&
      parseFloat(qiya.value) < firstzhenkong
    ) {
      if (select_res.value[4].status == "OFF") {
        automatic_select(1);
      }
      if (
        select_res.value[4].status == "ON" &&
        select_res.value[1].status == "ON"
      ) {
        automatic_select(3);
      }
      if (
        select_res.value[4].status == "OFF" &&
        select_res.value[1].status == "ON"
      ) {
        automatic_select(4);
      }
      if (
        select_res.value[3].status == "ON" &&
        select_res.value[1].status == "ON"
      ) {
        automatic_select(5);
      }
      if (
        select_res.value[3].status == "ON" &&
        select_res.value[1].status == "ON" &&
        select_res.value[6].status == "ON" &&
        select_res.value[8].status == "OFF"
      ) {
        automatic_select(6);
      }
    } else {
      if (
        select_res.value[6].status === "OFF" &&
        parseFloat(qiya.value) < firstzhenkong
      ) {
        switchstatus(img[1]);
      }
      if (
        parseFloat(qiya.value) < secshenkong.value &&
        select_res.value[3].status == "ON" &&
        select_res.value[1].status == "ON" &&
        select_res.value[6].status == "ON" &&
        select_res.value[2].status == "ON" &&
        select_res.value[8].status == "OFF"
      ) {
        automatic_select(7);
      }
      if (
        parseFloat(qiya.value) < secshenkong.value &&
        select_res.value[3].status == "ON" &&
        select_res.value[1].status == "ON" &&
        select_res.value[6].status == "ON" &&
        select_res.value[2].status == "ON" &&
        select_res.value[8].status == "ON"
      ) {
        if (using.value) {
          automatic_select(8);
        }
      }
      if (
        select_res.value[3].status == "ON" &&
        select_res.value[1].status == "ON" &&
        select_res.value[6].status == "ON" &&
        select_res.value[2].status == "OFF" &&
        select_res.value[8].status == "ON" &&
        select_res.value[7].status == "OFF"
      ) {
        automatic_select(10);
      }
    }
  }
  if (select_res.value[0].status === "OFF") {
  } else {
    for (let i = 0; i < select_res.value.length; i++) {
      if (select_res.value[i].status === "ON") {
        switch (select_res.value[i].statusname) {
          case "机械泵":
            startbeng1();
            break;
          case "分子泵":
            startbeng2();
            break;
          case "放气阀":
            startfangqi();
            break;
          case "下预抽阀":
            startfa2();
            break;
          case "上预抽阀":
            startfa1();
            break;
          case "主阀":
            startfa3();
            break;
          case "电流":
            dianliu_status2.value = "停止加热";
            break;
          case "蜂鸣器":
            message.error("警告！！");
            break;
        }
        if (
          select_res.value[2].status === "ON" ||
          select_res.value[4].status === "ON"
        ) {
          img_render[2].imgurl = require("../assets/machine/上管open.png");
        }
        if (
          select_res.value[2].status === "ON" ||
          select_res.value[3].status === "ON"
        ) {
          img_render[1].imgurl = require("../assets/machine/分子泵open.png");
        }
      } else if (select_res.value[i].status === "OFF") {
        switch (select_res.value[i].statusname) {
          case "机械泵":
            closebeng1();
            break;
          case "分子泵":
            closebeng2();
            break;
          case "放气阀":
            closefangqi();
            break;
          case "下预抽阀":
            closefa2();
            break;
          case "上预抽阀":
            closefa1();
            break;
          case "主阀":
            closefa3();
            break;
          case "电流":
            dianliu_status2.value = "开始加热";
            break;
        }
      }
    }
    if (
      select_res.value[2].status === "OFF" &&
      select_res.value[4].status === "OFF"
    ) {
      img_render[2].imgurl = require("../assets/machine/上管.png");
    }
    if (
      select_res.value[2].status === "OFF" &&
      select_res.value[3].status === "OFF"
    ) {
      img_render[1].imgurl = require("../assets/machine/分子泵.png");
    }
  }
}
function askstatus() {
  let zhiling_str = main("读取输出", "位置0", "数量8", "空", test_data, 0x00);
  sendlevel = 1;
  datapause(zhiling_str[4], zhiling_str, send_count);
}
function askI() {
  const ask_data = [0x5a, 0x66, 0x01, 0x00, 0x00, 0xa5];
  writeport_heating(ask_data);
}
function askfenzibeng() {
  const ask_data = core_cmd(address.value, "读取状态", R_result);
  writeport_heating(ask_data);
}

async function PlcPortlist() {
  ClosePort(false, "COM10");
}
async function HeatingPortlist() {
  CloseHeatingPort(false, "COM7");
}
async function FenziPortlist() {
  CloseFenziPort(false, "COM2");
}
async function PortClose() {
  var serialport = require("serialport");
  //  获取串口列表
  const res = await serialport.list();
  // let portName = "";
  for (let i = 0; i < res.length; i++) {
    if (res[i].path === port.path) {
      ClosePort(true, res[i].path);
    } else if (res[i].path === port_heating.path) {
      CloseHeatingPort(true, res[i].path);
    } else if (res[i].path === port_fenzi.path) {
      CloseFenziPort(true, res[i].path);
    }
  }
}
var homeinterval = setInterval(() => {
  timer, this_runtime();
  if (port_heating.isOpen) {
    askI();
  }
}, 500);
setInterval(() => {
  select_all();
}, 50);

onMounted(() => {
  PlcPortlist();
  FenziPortlist();
  setTimeout(() => {
    HeatingPortlist();
  }, 500);
  setTimeout(() => {
    if (port.isOpen) {
      askstatus();
      download_status();
    }
    if (port_heating.isOpen) {
      askI();
    }
    if (port_fenzi.isOpen) {
      askfenzibeng();
    }
  }, 1000);
  select_all();
  homeinterval;
  control();
});

onUnmounted(() => {
  upload_status();
  PortClose();
  clearInterval(homeinterval);
});
function ou(time) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, time * 1000);
  });
}
</script>
<style>
.status {
  /*状态栏*/
  left: 103px;
  top: 25px;
  width: 880px;
  height: 40px;
  /* background: rgba(204, 204, 204, 1); */
  border: 3px white solid;
  border-radius: 10px;
}

.time {
  position: relative;
  top: 2.5px;
  left: 10px;
  width: 200px;
  display: flex;
}

.start {
  position: relative;
  top: 2.5px;
  left: 200px;
  width: 200px;
  display: flex;
}

.mode {
  position: relative;
  top: 2.5px;
  left: 400px;
  width: 180px;
  display: flex;
}

.runtime {
  position: relative;
  top: 2.5px;
  left: 620px;
  width: 300px;
  display: flex;
}

.time span,
.runtime span,
.start span,
.mode span {
  /*文本*/
  position: absolute;
  display: inline;
  left: 0px;
  top: 0px;
  font-size: 18px;
  font-family: "Microsoft YaHei";
  color: white;
}

.beginbtn {
  /*开始按钮*/
  left: 20px;
  top: 540px;
  width: 100px;
  z-index: 1;
}

.workmode {
  /*初始化按钮*/
  left: 80px;
  top: 540px;
  width: 100px;
  z-index: 1;
}

.dianliubtn {
  left: 0px;
  top: 560px;
  width: 100px;
  z-index: 1;
}
.logo {
  height: 50px;
}
.title {
  /* width:auto; */
  /* height: 75px; */
  text-align: center;
  background-color: #16161e;
  color: #ffffff;
  text-align: center;
  margin-top: 10px;
  margin-bottom: 10px;
  /* line-height: 75px; */
  font-size: 30px;
}

.machine {
  width: 500px;
  height: 600px;
  position: relative;
  left: 40px;
  top: -80px;
}

.contain {
  position: relative;
}

.pie1 {
  position: absolute;
  left: 230px;
  top: 311px;
}

.pie2 {
  /* 上管 */
  position: absolute;
  left: 125px;
  top: 95px;
}

.pie3 {
  /* 上管 */
  position: absolute;
  left: 25px;
  top: 135px;
}

.pie4 {
  /* 上管 */
  position: absolute;
  left: 160px;
  top: 135px;
}

.beng1 {
  position: absolute;
  left: 290px;
  top: 438px;
}

.beng2 {
  position: absolute;
  left: 19px;
  top: 350px;
}

.fengshan {
  position: absolute;
  left: 27px;
  top: 460px;
}

.fa1 {
  position: absolute;
  left: 219px;
  top: 199px;
}

.fa2 {
  position: absolute;
  left: 220px;
  top: 344px;
}

.fa3 {
  position: absolute;
  left: 11px;
  top: 267px;
}

.zhenkongshi {
  position: absolute;
  left: 102px;
  top: 37px;
}

.qiya1 {
  visibility: hidden;
  position: absolute;
  left: 300px;
  top: 265px;
}

.qiya2 {
  position: absolute;
  left: 60px;
  top: 87px;
}

.fangqi {
  position: absolute;
  left: 195px;
  top: 109px;
}

.timeline {
  position: absolute;
  left: 300px;
  top: 70px;
  height: 30px;
}

.slider {
  position: absolute;
  /* margin-left: 50px; */
  left: 770px;
  top: 190px;
  height: 500px;
}

.ant-slider-vertical .ant-slider-handle {
  display: block;
  width: 30px;
  height: 15px;
  color: red;
  border-radius: 0;
  left: -4px;
}
.ant-result-title {
  color: #fff;
}
.zhenkongresult {
  color: white;
  position: absolute;
  top: 80px;
  left: -10px;
  visibility: visible;
}
.zhenkongunresult {
  color: white;
  position: absolute;
  top: 80px;
  left: -10px;
  visibility: hidden;
}
.Continueto {
  color: white;
  position: absolute;
  top: 120px;
  left: -10px;
  visibility: visible;
}
.unContinueto {
  color: white;
  position: absolute;
  top: 120px;
  left: -10px;
  visibility: hidden;
}
.biaoshi1 {
  color: white;
  position: absolute;
  top: 295px;
  left: 175px;
}

.biaoshi2 {
  color: white;
  position: absolute;
  top: 470px;
  left: 175px;
}

.biaoshi3 {
  color: white;
  position: absolute;
  top: 370px;
  left: 115px;
}

.biaoshi4 {
  color: white;
  position: absolute;
  top: 180px;
  left: 290px;
}

.send_text {
  color: #ffffff;
  position: absolute;
  top: 700px;
  left: 60px;
  font-size: 18px;
}

.chart {
  clear: both;
  /* height: calc((100%-70px)/2); */
  height: 300px;
  width: 350px;
  float: right;
  /* border: 1px green solid; */
  position: absolute;
  left: 410px;
}

.chart1 {
  position: absolute;
  top: 100px;
}

.chart2 {
  position: absolute;
  top: 400px;
}

.machine_use {
  position: absolute;
  left: -20px;
}

.chart-data1,
.chart-data2 span {
  color: #fff;
  font-size: 30px;
  font-weight: bold;
}

.chart-data1 {
  position: absolute;
  left: 10px;
  top: 10px;
}

.chart-data2 {
  position: absolute;
  left: 10px;
  top: 10px;
}
.closewarning {
  left: 400px;
  top: 30px;
  width: 100px;
  z-index: 1;
  visibility: visible;
}
.openwarning {
  left: 400px;
  top: 30px;
  width: 100px;
  z-index: 1;
  visibility: hidden;
}
</style>
