// import {openPort,num_to_hex,decryption,encryption} from './index'
// import { ref } from 'vue';
// import { message } from 'ant-design-vue';
// var read_data = ref([]);
// var COM3 = openPort('COM3')
// // COM3.close()
// COM3.open(function (err) {
//     if (err) {
//         message.error('PLC连接失败！');
//         console.log("COMERR:"+err)
//         return;
//     }
//     if (COM3.isOpen) {
//         message.success('PLC连接成功！');
//         // let woshou_data=[0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00,0x00]
//         COM3.on('data', (data) => {
//             // console.log('COM3接收数据data：', data)
//             if (data.length == 32) {                
//                 read_data.value = data           
//             } else if (data.length == 8) {
//                 {
//                     if (read_data.value.length == 32) {
//                         read_data.value = []
//                         for (let i = 0; i < 8; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     } else {
//                         for (let i = 0; i < 8; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     }
//                 }
//             } else if (data.length == 16) {
//                 {
//                     if (read_data.value.length == 32) {
//                         read_data.value = []
//                         for (let i = 0; i < 16; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     } else {
//                         for (let i = 0; i < 16; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     }
//                 }
//             }
//             else if (data.length == 24) {
//                 {
//                     if (read_data.value.length == 32) {
//                         read_data.value = []
//                         for (let i = 0; i < 24; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     } else {
//                         for (let i = 0; i < 24; i++) {
//                             read_data.value.push(data[i])
//                         }
//                     }
//                 }
//             }
//             COM3.flush()
//         });
//     }
// });
// if (COM3.isOpen) {
//     message.success('COM3已打开')
// }
// else {
//     COM3.open(function (err) {
//         if (err) {
//             message.error('端口打开失败！');
//         }
//         if (COM3.isOpen) {
//             message.success('COM3已打开')
//         }
//     });
// }
// function sendCom(data) {
//     console.log(COM3.isOpen)
//     if (COM3.isOpen) {
//         // console.log('COM3发送数据：'+ data)
//         // console.log('COM3发送数据hex：'+ num_to_hex(data))
//         COM3.write(data)
//         COM3.drain(function (err) {
//             if (err) {  
//                 console.log("Send error"+err)            
//             }
//             else {
//                 // console.log("发送完成")
//             }
//         }
//         )
//         return 
//     }
//     else {
//         COM3.open(function (err) {
//             if (err) {
//                 message.error('端口打开失败！');
//                 return;
//             }
//         });
//         if (COM3.isOpen) {
//             message.success('COM3打开成功，请重新发送命令')
//             return
//         }
//     }
// }
// function readCom() {
//     if (COM3.isOpen) {
//         // console.log('COM3已打开')   
//         return getcommand()            
//     } else {
//         // console.log('COM3未打开，请先打开COM3')
//         COM3.open(function (err) {
//             if (err) {
//                 message.error('端口打开失败！');
//                 return;
//             }
//             message.success('端口打开成功！');
//         });
//         if (COM3.isOpen) {
//             message.success('COM3打开成功')
//             return COM3
//         }
//     }
// }
// function sendcommand(command) {
//     // console.log("原始数据："+num_to_hex(command))
//     let encrypt_str = encryption(command)
//         sendCom(encrypt_str)
//     return   
// }
// function getcommand() {
//     let encrypt_str = []
//     for (let i = 0; i < 32; i++) {
//         encrypt_str[i] = read_data.value[i]
//     }
//     if (encrypt_str[0] == 0x5A) {
//         // console.log("dasdasd:"+encrypt_str.length)
//         let zhiling_str = []
//         zhiling_str = decryption(encrypt_str)
//         let peload = []
//         // console.log('回复指令解析'+zhiling_str)
//         if (zhiling_str[3] == 0x66) {
//             for (let i = 0; i < 25; i++) {
//                 peload[i] = zhiling_str[i + 4]
//             }
//         }  
//         // console.log("peload:"+peload)
//         return peload
//     } else {
//         return '指令格式错误'+encrypt_str[0] 
//     } 
// }
// function closed(){
//     // COM3.close()
//     message.error('离开操作页面')
// }
// export {readCom,sendcommand,closed}