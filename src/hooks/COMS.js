import {num_to_hex,decryption,encryption} from './index'
import { message } from 'ant-design-vue';
var port;
var hexData = [] //  结果
// var isOpen = false //  串口是否打开
//  打开串口方法
async function openPort(isOpen) {
    // 串口操作--------获取串口信息
    var serialport = require("serialport");
    //  获取串口列表
    const res = await serialport.list();
    let portName = "";
    res.forEach((val) => {
      console.log(val.manufacturer)
      if (val.manufacturer === "wch.cn") {
        portName = val.path;
        portName = val.path;
      }
    });
    if (portName === "") return message.error("串口未找到!");
    //  设置打开串口参数
    port = new serialport(
      portName,
      {
        baudRate: 19200,
        dataBits: 8,
        autoOpen: false,
      },
      false
    );
    // 打开串口并提示
    port.open((error) => {
      if (error) {
        message.error("串口打开失败!");
        isOpen = false;
        console.log("打开端口" + "错误：" + error);
      } else {
        message.success("串口开启!");
        console.log("打开端口成功，正在监听数据中");
        isOpen = true;
      }
    });
    //  监听数据
    port.on("data", (data) => {
      if (data.length === 32) {
        let tempData = decryption(data)
       for (let i = 0; i < 25; i++) {
          hexData[i]=tempData[i+4]
       }
      } else {
        let cunchudata=[]
        for(let i=0;i<data.length;i++){
          cunchudata.push(data[i])
        }
        if(cunchudata.length===32){
          let tempData = decryption(cunchudata)
          for (let i = 0; i < 25; i++) {
             hexData[i]=tempData[i+4]
          }
          // tempData=[]
          // hexData=[]
        }
      }
      port.flush()
    });
  }

  //  写入数据方法
function writeport(writeData) {
    hexData = [];
    console.log("write data:" +(encryption(writeData)))
    port.write(writeData, function (err, a) {
      if (err) {
        console.log(err);
        return console.log("Error on write: ", err.message);
      }
    });
  }

  //  关闭串口
  function closePort(isOpen) {
    if (isOpen) {
    //   endTest();
      port.close((err) => {
        console.log(err);
        if (!err) {
          message.success("串口关闭成功!");
          isOpen = false;
        } else {
          message.success("串口已经关闭!");
          isOpen = false;
        }
      });
    } else {
      openPort(isOpen);
    }
  }
  export {openPort,writeport,closePort,hexData}