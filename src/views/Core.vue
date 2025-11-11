<template>
  <div class="main ">
    <div class="core_content">
      <a-row class="show_status">
        <a-col :span="2"></a-col>
        <a-col :span="20" class="zhanwei">
          <a-card
            :bordered="false"
            style="width: auto;height: auto;margin: 20px;"
          >
            <p>分子泵FF-150：{{ core_status }}</p>
            <h1>{{ speed }}HZ</h1>
            <p>电流：{{ a_i }}A</p>
            <p>电压：{{ u_v }}V</p>
            <p>温度：{{ t_c }}℃</p>
          </a-card>
        </a-col>
        <a-col :span="2"></a-col>
      </a-row>
      <a-row>
        <a-col :span="10"></a-col>
        <a-col :span="4"
          ><a-button type="primary" @click="read_wendu()"
            >读取电机温度</a-button
          ></a-col
        >
        <a-col :span="10"></a-col>
      </a-row>
    </div>
  </div>
</template>
<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { message } from "ant-design-vue";
var port_fenzi;
const yaml = require("js-yaml");
const fs = require("fs-extra");
const address = ref(16);
const core_status = ref("正在查找驱动器");
const speed = ref("0");
const u_v = ref("0");
const a_i = ref("0");
const t_c = ref("0");
let R_result = [];
let hexData_fenzi = [];
function core_cmd(address, cmd, R_result) {
  let cmd_map = yaml.load(
    fs.readFileSync("resources/communications/req_core.yaml"),
    "utf8"
  );
  let cmd_str = cmd_map[cmd];
  // console.log(cmd_str);
  cmd_str[0] = address;
  for (let i = 0; i < cmd_str.length; i++) {
    R_result.push(cmd_str[i]);
  }
}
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
function read_stauts() {
  R_result = [];
  hexData_fenzi = [];
  core_cmd(address.value, "读取状态", R_result);
  crc_check(R_result);
  writeport_fenzi(R_result);
  if (
    hexData_fenzi[0] != address.value ||
    hexData_fenzi[1] != 0x03 ||
    hexData_fenzi[2] != 0x08
  ) {
    message.error("读取失败");
    u_v.value = undefined;
    a_i.value = undefined;
    speed.value = undefined;
  } else {
    speed.value = hexData_fenzi[3] * 100 + hexData_fenzi[4];
    u_v.value = (hexData_fenzi[5] * 100 + hexData_fenzi[6]) * 0.01;
    a_i.value = (hexData_fenzi[7] * 100 + hexData_fenzi[8]) * 0.01;
    for (let i = 0; i < 8; i++) {
      if (hexData_fenzi[10] && 0x01 << i == 1) {
        switch (i) {
          case 0:
            core_status.value = "不启动故障";
            setTimeout(() => {}, 500);
            break;
          case 1:
            core_status.value = "过载故障";
            setTimeout(() => {}, 500);
            break;
          case 2:
            core_status.value = "正常转速";
            setTimeout(() => {}, 500);
            break;
          case 3:
            core_status.value = "高转速";
            setTimeout(() => {}, 500);
            break;
          case 4:
            core_status.value = "工作中";
            setTimeout(() => {}, 500);
            break;
          case 5:
            core_status.value = "过流故障";
            setTimeout(() => {}, 500);
            break;
          case 6:
            core_status.value = "过热故障";
            setTimeout(() => {}, 500);
            break;
          case 7:
            core_status.value = "超时";
            setTimeout(() => {}, 500);
            break;
        }
      }
    }
  }
  console.log("状态：" + hexData_fenzi);
}
function read_wendu() {
  R_result = [];
  hexData_fenzi = [];
  core_cmd(address.value, "读电机温度", R_result);
  crc_check(R_result);
  R_result.shift();
  writeport_fenzi(R_result);
}

//  关闭分子串口
function closefenziPort(isOpen, portname) {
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
    for(let i=0;i<data.length;i++){
        hexData_fenzi[i]=data[i]
    }
    read_port_fenzi(hexData_fenzi);
  });
}
function writeport_fenzi(data) {
  console.log(data);
  port_fenzi.write(data, function(err) {
    if (err) {
      console.log(err);
      return console.log("分子泵 Error on write: ", err.message);
    }
  });
}
// 读取分子泵串口
function read_port_fenzi(data) {
  console.log("分子data：" + data);
  if (data.length == 0) {
  } else {
  }
}
var readfenzi=setInterval(() => {
// read_port_fenzi(hexData_fenzi);
}, 500);
onMounted(() => {
  closefenziPort(false, "COM2");
  read_stauts();
});
onUnmounted(() => {
  closefenziPort(true, "COM2");
});
</script>
<style>
.zhanwei {
  /* border: 1px red solid; */
  color: #ffffff;
}
.show_status {
  height: 380px;
}
.core_content p {
  font-size: 20px;
}
.core_content div {
  font-size: 20px;
}
.core_content .ant-btn {
  margin-top: 10px;
  height: 40px;
  width: 180px;
  font-size: 20px;
}
.core_setting {
  height: 200px;
}
.core_content {
  margin-top: 30px;
}
.core_start {
  margin-bottom: 20px;
}
</style>
