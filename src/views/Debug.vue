<template>
    <div class="main main_left">
        <a-row>
            <a-col :span="8">
                <p style="color: #fff;margin-left: 20px;">I/OTest</p>
                <a-button @click="opendebug()">打开侧边debug</a-button>
            </a-col>
            <a-col :span="8">
                <a-button class="IOtest" @click="gongnengqiehuan()">{{ gongneng }}</a-button>
            </a-col>
            <a-col :span="8">
                <a-button class="IOtest" @click="all_Oqiehuan">{{ all_O }}</a-button>
            </a-col>
        </a-row>
        <a-row type="flex" class="fun_1 IOtest">
            <a-col :flex="1" v-for="(item, index) in io_list" :key="index" :class="item.class">
                <a-button @click="io_test(item.io1)" class="test_button">{{ item.io1text }}</a-button>
                <a-button @click="io_test(item.io2)" class="test_button">{{ item.io2text }}</a-button>
                <a-button @click="io_test(item.io3)" class="test_button">{{ item.io3text }}</a-button>
                <a-button @click="io_test(item.io4)" class="test_button">{{ item.io4text }}</a-button>
                <a-button @click="io_test(item.io5)" class="test_button">{{ item.io5text }}</a-button>
                <a-button @click="io_test(item.io6)" class="test_button">{{ item.io6text }}</a-button>
                <a-button @click="io_test(item.io7)" class="test_button">{{ item.io7text }}</a-button>
            </a-col>
        </a-row>
        <a-row>
            <a-col :span="8">
                <p style="color: #fff;margin-left: 20px;">开关test</p>
            </a-col>
            <a-col :span="8">
                <a-button class="IOtest" @click="gongnengqiehuan2()">{{ gongneng2 }}</a-button>
            </a-col>
            <a-col :span="8">
                <a-button class="IOtest" @click="all_switchqiehuan()">{{ all_switch }}</a-button>
            </a-col>
        </a-row>
        <a-row class="fun_2 IOtest">
            <a-col :span="4" v-for="(item, index) in switch_list" :key="index" :class="item.class">
                <a-button @click="switch_test(item.test_switch)" class="IOtest">{{ item.button_text }}</a-button>
                <div class="test_switch_data Iotest"><span class="test_switch_span">{{ item.text }}</span></div>
            </a-col>
            <a-col :span="4">
                <a-button @click="switch_set_auto_f()" class="IOtest">{{ switch_set_auto }}</a-button>
                <a-button @click="switch_get_auto_f()" class="IOtest">{{ switch_get_auto }}</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="shuru_set_auto_f()" class="IOtest">{{ shuru_set_auto }}</a-button>
                <a-button @click="shuru_get_auto_f()" class="IOtest">{{ shuru_get_auto }}</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="pwm_test(0)" class="IOtest">pwm设置0</a-button>
                <a-button @click="pwm_test(10)" class="IOtest">pwm设置10</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="pwm_test(25)" class="IOtest">pwm设置25</a-button>
                <a-button @click="pwm_test(40)" class="IOtest">pwm设置40</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="pwm_test(75)" class="IOtest">pwm设置75</a-button>
                <a-button @click="pwm_test(90)" class="IOtest">pwm设置90</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="pwm_test(95)" class="IOtest">pwm设置95</a-button>
                <a-button @click="pwm_test(96)" class="IOtest">pwm设置96</a-button>
            </a-col>
            <a-col :span="4">
                <a-button @click="pwm_test(97)" class="IOtest">pwm设置97</a-button>
                <a-button @click="pwm_test(98)" class="IOtest">pwm设置98</a-button>
            </a-col>
            <a-col :span="4">
                <div class="test_switch_data"><span class="test_switch_span">电流:{{ dianliu }}A</span></div>
                <div class="test_switch_data"><span class="test_switch_span">真空:{{ zhenkong }}Pa</span></div>
            </a-col>
        </a-row>
        <a-row>
            <a-col :span="6">
                <a-button @click="read_Firmware_V()" class="IOtest">读取固件版本号</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="read_Hardware_V()" class="IOtest">读取硬件版本号</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="read_I()" class="IOtest">读取电流</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="read_Vacuum()" class="IOtest">读取真空度</a-button>
            </a-col>
        </a-row>
        <a-row type="flex" class="fun_3 IOtest">
            <a-col :span="6">
                <div class="test_switch_data"><span class="test_switch_span">AD值:{{ AD }}</span></div>
            </a-col>
            <a-col :span="6">
                <div class="test_switch_data"><span class="test_switch_span">PWM:{{ PWM }}</span></div>
            </a-col>
            <a-col :span="6">
                <a-button @click="chunk_test" class="IOtest">串口回环测试</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="reconnect" class="IOtest">重连接</a-button>
            </a-col>
        </a-row>
        <a-row>
            <a-col :span="6">
                <a-button @click="read_AD()" class="IOtest">读取AD</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="read_PWM()" class="IOtest">读取PWM</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="set_auto_AD()" class="IOtest">{{ auto_AD }}</a-button>
            </a-col>
            <a-col :span="6">
                <a-button @click="get_auto_AD()" class="IOtest">获取自动更新状态</a-button>
            </a-col>
        </a-row>
        <a-row type="flex" class="fun_4 IOtest">
            <a-col :span="8"><span class="test_switch_span" id="leijiyunxing" style=" width: auto;">累计运行:{{ all_runtime
            }}</span></a-col>
            <a-col :span="8"></a-col>
            <a-col :span="8">
                <a-button type="primary" @click="showModal" class="begin">退出</a-button>
            </a-col>
        </a-row>
        <a-modal title="退出" v-model:visible="visible" :confirm-loading="confirmLoading" @ok="handleOk">
            <p>{{ modalText }}</p>
            <a-input-password v-model:value="value" placeholder="请输入密码" v-on:focus="keyboard()" />
        </a-modal>
    </div>
</template>
<script setup>
import { ref, reactive, onMounted, onUnmounted, onBeforeUnmount } from 'vue';
import { message } from 'ant-design-vue';
import sq3 from "sqlite3";
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { main, datetime, readCom, sendcommand } from '../hooks';
import router from '../router';
dayjs.locale('zh-cn');
const { ipcRenderer } = require('electron');
const yaml = require('js-yaml');
const fs = require('fs-extra');
const sqlite3 = sq3.verbose()
const db = new sqlite3.Database('test.db')
var now = ref(0);
var last = ref(0);
var data = ref();
const AD = ref(0);
const PWM = ref(0);
const all_runtime = ref('00:00:00');
const resMap = yaml.load(fs.readFileSync('resources/communications/res_communication.yaml'), 'utf8');
function main_analysis(command) {
    if (command.length != 25) {
        console.log("command截取错误")
        console.log("command:::" + command)
        message.info(command.length)
        return
    } else {
        switch (command[0]) {
            case 0x9E:
                if (command[3] == 0x7E) {
                    switch (command[1]) {
                        case 0x00:
                            {
                                let cpumodel = ''
                                for (let i = 0; i < command[25]; i++) {
                                    cpumodel += command[4 + i]
                                }
                                message.success('CPUmodel:' + cpumodel)
                                break;
                            }
                        case 0x01:
                            {
                                let cpuid = ''
                                for (let i = 0; i < command[25]; i++) {
                                    cpuid += command[4 + i]
                                }
                                message.success('CPUid:' + cpuid)
                                break;
                            }
                        case 0x1C:
                            {
                                message.success('固件版本：' + command[4] << 8 | command[5] * 0.01)
                                break;
                            }
                        case 0x1D:
                            {
                                message.success('硬件版本：' + command[4] << 8 | command[5] * 0.01)
                                break;
                            }
                        case 0x1E:
                            {
                                message.success('设备状态' + resMap[command[2]])
                                break;
                            }
                        case 0x21:
                            {
                                message.success('输入点数量' + command[2])
                                break;
                            }
                        case 0x22:
                            {
                                message.success('输出点数量' + command[2])
                                break;
                            }
                        case 0x23:
                            {
                                message.success('开关数量' + command[2])
                                break;
                            }
                        case 0x40:
                            {
                                message.success('40')
                                break;
                            }
                        case 0x41:
                            {
                                message.success('41')
                                break;
                            }
                        case 0x42:
                            {
                                message.success('42')
                                break;
                            }
                        case 0x43:
                            {
                                message.success('43')
                                break;
                            }
                        case 0x44:
                            {
                                message.success('44')
                                break;
                            }
                        case 0x45:
                            {
                                message.success('45')
                                break;
                            }
                    }
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0x9F:
                if (command[3] == 0x7E) {
                    message.success('握手成功')
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA0:
                if (command[3] == 0x7E) {
                    let status = ''
                    if (command[4] == 0x00)
                        status = '关'
                    else
                        status = '开'
                    message.success('输入点从位置开始' + command[1] + '长度为' + command[2] + '的输入点状态为' + status)
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA1:
                if (command[3] == 0x7E) {
                    let status = ''
                    if (command[4] == 0x00)
                        status = '关'
                    else
                        status = '开'
                    message.success('输出点从位置开始' + command[1] + '长度为' + command[2] + '的输出点状态为' + status)
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA2:
                if (command[3] == 0x7E) {
                    let status = ''
                    if (command[2] == 0xFF) {
                        status = '全关'
                        command[1] = null
                    }
                    else if (command[2] == 0xFE) {
                        status = '全开'
                        command[1] = null
                    }
                    else if (command[2] == 0x00)
                        status = '关'
                    else
                        status = '开'
                    message.success('设置输出点' + command[1] + '的状态为' + status)
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA3:
                if (command[3] == 0x7E) {
                    let status = ''
                    if (command[7] == 0x00)
                        status = '关'
                    else
                        status = '开'
                    message.success('读取开关' + command[1] + '的状态为' + status)
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA4:
                if (command[3] == 0x7E) {
                    let status = ''
                    if (command[2] == 0xFF) {
                        status = '全关'
                        command[1] = null
                    }
                    else if (command[2] == 0xFE) {
                        status = '全开'
                        command[1] = null
                    }
                    else if (command[2] == 0x00)
                        status = '关'
                    else
                        status = '开'
                    message.success('设置开关' + command[1] + '的状态为' + status)
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA5:
                if (command[3] == 0x7E) {
                    let Model = ''
                    if (command[2] == 0x00) {
                        Model = '开关模块'
                    } else {
                        Model = '输入模块'
                    }
                    if (command[1] == 0x00) {
                        message.success('设置' + Model + '失能状态')
                    } else if (command[1] == 0x01) {
                        message.success('设置' + Model + '使能状态')
                    } else if (command[1] == 0x02) {
                        message.success('获取' + Model + '自动上报状态')
                    }
                } else {
                    message.error('错误信息' + resMap[command[3]])

                }
                break;
            case 0xA6:
                if (command[3] == 0x7E) {
                    let ADdata = command[4] + '.' + command[5]
                    message.success('AD值为' + ADdata)
                    AD.value = ADdata
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA7:
                if (command[3] == 0x7E) {
                    if (command[1] == 0x00) {
                        message.success('停止模拟量自动更新')
                    } else if (command[1] == 0x01) {
                        message.success('气动模拟量自动更新')
                    } else if (command[1] == 0x02) {
                        let status = ''
                        if (command[1] == 0x00)
                            status = '关'
                        else
                            status = '开'
                        message.success('自动更新状态为:' + status)
                    }
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA8:
                if (command[3] == 0x7E) {
                    if (command[1] == 0x01) {
                        message.success('设置PWM角度百分比为：' + command[2])
                    } else {
                        message.success('PWM角度百分比为：' + command[2])
                        PWM.value = command[2]
                    }
                    break;
                } else {
                    message.error('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xA9:
                IV_read
                if (command[3] == 0x7E) {
                    let I_result = command[4] << 8 | command[5]
                    dianliu.value = I_result * 0.1
                    // message.success('电流：' + I_result * 0.1 + 'A')
                    break;
                } else {
                    // message.error('错误信息'+resMap[command[3]])
                    console.log('错误信息' + resMap[command[3]])
                    break;
                }
            case 0xAA:
                {
                    IV_read
                    let zhengshu = [command[4]]
                    let xiaoshu = [command[5]]
                    let zhishu = [command[6], command[7]]
                    let buf1 = Buffer.from(zhengshu)
                    let buf2 = Buffer.from(xiaoshu)
                    let buf3 = Buffer.from(zhishu)
                    if (command[3] == 0x7E) {
                        let V_result = buf1.toString('ascii') + '.' + buf2.toString('ascii') + 'E' + buf3.toString('ascii')
                        zhenkong.value = V_result
                        // message.success('真空：' + V_result + 'Pa')
                        zhenkong.value = V_result
                        if (buf1 == buf2 == buf3 == 0) {
                            zhenkong.value = 0
                        }
                    } else {
                        // message.error('错误信息'+resMap[command[3]])
                        console.log('错误信息' + resMap[command[3]])

                    }
                    break;
                }
        }
    }
}
function opendebug() {
    ipcRenderer.send('debug-switch')
}
var gongneng = ref('读取');
function gongnengqiehuan() {
    if (gongneng.value == '读取') {
        gongneng.value = '设置';
    }
    else {
        gongneng.value = '读取';
    }
}
var all_O = ref('开启');
function all_Oqiehuan() {
    if (all_O.value == '开启') {
        all_O.value = '关闭';
        let zhiling_str = main('设置输出', 'all开', 'OPEN', '空', test_data, 0x00)
        console.log('zhiling_str' + zhiling_str)
        sendcommand(zhiling_str)
        message.success('设置成功')
        return
    }
    else {
        all_O.value = '开启';
        let zhiling_str = main('设置输出', 'all关', 'CLOSE', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
        return
    }
}
var IO_switch = true
var kaiguan_switch = true
function pwm_test(num) {
    let zhiling_str = main('PWM_DUTY', '设置PWM角度百分比', '空', '空', test_data, 0x00)
    zhiling_str[6] = num
    console.log("PWM:"+zhiling_str)
    sendcommand(zhiling_str)
}
const test_data = [0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00]
function io_test(io) {
    switch (io) {
        case 'i1':
            {
                let zhiling_str = main('读取输入', '位置0', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str)
                break;
            }
        case 'i2':
            {
                let zhiling_str2 = main('读取输入', '位置1', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str2)
                break;
            }
        case 'i3':
            {
                let zhiling_str3 = main('读取输入', '位置2', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str3)
                break;
            }
        case 'i4':
            {
                let zhiling_str4 = main('读取输入', '位置3', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str4)
                break;
            }
        case 'i5':
            {
                let zhiling_str5 = main('读取输入', '位置4', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str5)
                break;
            }
        case 'i6':
            {
                let zhiling_str6 = main('读取输入', '位置5', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str6)
                break;
            }
        case 'i7':
            {
                let zhiling_str7 = main('读取输入', '位置6', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str7)
                break
            }
        case 'i8':
            {
                let zhiling_str8 = main('读取输入', '位置7', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str8)
                break;
            }
        case 'i9':
            {
                let zhiling_str9 = main('读取输入', '位置8', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str9)
                break;
            }
        case 'i10':
            {
                let zhiling_str10 = main('读取输入', '位置9', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str10)
                break;
            }
        case 'i11':
            {
                let zhiling_str11 = main('读取输入', '位置10', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str11)
                break;
            }
        case 'i12':
            {
                let zhiling_str12 = main('读取输入', '位置11', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str12)
                break;
            }
        case 'i13':
            {
                let zhiling_str13 = main('读取输入', '位置12', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str13)
                break;
            }
        case 'i14':
            {
                let zhiling_str14 = main('读取输入', '位置13', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str14)
                break;
            }
        case 'o1':
            if (gongneng.value == '读取') {
                let zhiling_str1 = main('读取输出', '位置0', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str1)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str1 = main('设置输出', '位置0', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str1)
                } else {
                    IO_switch = true
                    let zhiling_str1 = main('设置输出', '位置0', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str1)
                }
            }
            break;
        case 'o2':
            if (gongneng.value == '读取') {
                let zhiling_str2 = main('读取输出', '位置1', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str2)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str2 = main('设置输出', '位置1', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str2)
                } else {
                    IO_switch = true
                    let zhiling_str2 = main('设置输出', '位置1', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str2)
                }
            }
            break;
        case 'o3':
            if (gongneng.value == '读取') {
                let zhiling_str3 = main('读取输出', '位置2', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str3)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str3 = main('设置输出', '位置2', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str3)
                } else {
                    IO_switch = true
                    let zhiling_str3 = main('设置输出', '位置2', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str3)
                }
            }
            break;
        case 'o4':
            if (gongneng.value == '读取') {
                let zhiling_str4 = main('读取输出', '位置3', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str4)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str4 = main('设置输出', '位置3', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str4)
                } else {
                    IO_switch = true
                    let zhiling_str4 = main('设置输出', '位置3', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str4)
                }
            }
            break;
        case 'o5':
            if (gongneng.value == '读取') {
                let zhiling_str5 = main('读取输出', '位置4', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str5)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str5 = main('设置输出', '位置4', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str5)
                } else {
                    IO_switch = true
                    let zhiling_str5 = main('设置输出', '位置4', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str5)
                }
            }
            break;
        case 'o6':
            if (gongneng.value == '读取') {
                let zhiling_str6 = main('读取输出', '位置5', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str6)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str6 = main('设置输出', '位置5', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str6)
                } else {
                    IO_switch = true
                    let zhiling_str6 = main('设置输出', '位置5', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str6)
                }
            }
            break;
        case 'o7':
            if (gongneng.value == '读取') {
                let zhiling_str7 = main('读取输出', '位置6', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str7)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str7 = main('设置输出', '位置6', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str7)
                } else {
                    IO_switch = true
                    let zhiling_str7 = main('设置输出', '位置6', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str7)
                }
            }
            break;
        case 'o8':
            if (gongneng.value == '读取') {
                let zhiling_str8 = main('读取输出', '位置7', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str8)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str8 = main('设置输出', '位置7', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str8)
                } else {
                    IO_switch = true
                    let zhiling_str8 = main('设置输出', '位置7', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str8)
                }
            }
            break;
        case 'o9':
            if (gongneng.value == '读取') {
                let zhiling_str9 = main('读取输出', '位置8', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str9)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str9 = main('设置输出', '位置8', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str9)
                } else {
                    IO_switch = true
                    let zhiling_str9 = main('设置输出', '位置8', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str9)
                }
            }
            break;
        case 'o10':
            if (gongneng.value == '读取') {
                let zhiling_str10 = main('读取输出', '位置9', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str10)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str10 = main('设置输出', '位置9', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str10)
                } else {
                    IO_switch = true
                    let zhiling_str10 = main('设置输出', '位置9', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str10)
                }
            }
            break;
        case 'o11':
            if (gongneng.value == '读取') {
                let zhiling_str11 = main('读取输出', '位置10', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str11)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str11 = main('设置输出', '位置10', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str11)
                } else {
                    IO_switch = true
                    let zhiling_str11 = main('设置输出', '位置10', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str11)
                }
            }
            break;
        case 'o12':
            if (gongneng.value == '读取') {
                let zhiling_str12 = main('读取输出', '位置11', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str12)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str12 = main('设置输出', '位置11', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str12)
                } else {
                    IO_switch = true
                    let zhiling_str12 = main('设置输出', '位置11', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str12)
                }
            }
            break;
        case 'o13':
            if (gongneng.value == '读取') {
                let zhiling_str13 = main('读取输出', '位置12', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str13)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str13 = main('设置输出', '位置12', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str13)
                } else {
                    IO_switch = true
                    let zhiling_str13 = main('设置输出', '位置12', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str13)
                }
            }
            break;
        case 'o14':
            if (gongneng.value == '读取') {
                let zhiling_str14 = main('读取输出', '位置13', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str14)
            }
            else {
                if (IO_switch) {
                    IO_switch = false
                    let zhiling_str14 = main('设置输出', '位置13', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str14)
                } else {
                    IO_switch = true
                    let zhiling_str14 = main('设置输出', '位置13', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str14)
                }
            }
            break;
    }

}
var gongneng2 = ref('读取');
function gongnengqiehuan2() {
    if (gongneng2.value == '读取') {
        gongneng2.value = '设置';
    }
    else {
        gongneng2.value = '读取';
    }
}
var all_switch = ref('写时间限制');
function all_switchqiehuan() {
    if (all_switch.value == '写时间限制') {
        all_switch.value = '写上电限制';
        let zhiling_str = main('查询设备配置信息', '写时间限制', '空', '空', test_data, 0x00)
        zhiling_str[8] = 0xff
        zhiling_str[9] = 0xff
        zhiling_str[10] = 0xff
        zhiling_str[11] = 0xff
        zhiling_str[28]=0x04
        console.log('1112122121::' + zhiling_str)
        sendcommand(zhiling_str)
    }
    else {
        all_switch.value = '写时间限制';
        let zhiling_str = main('查询设备配置信息', '写上电限制', '空', '空', test_data, 0x00)
        zhiling_str[8] = 0xff
        zhiling_str[9] = 0xff
        zhiling_str[10] = 0xff
        zhiling_str[11] = 0xff
        zhiling_str[28]=0x04
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
}
function switch_test(switch_t) {
    switch (switch_t) {
        case 'switch_1':
            if (gongneng2.value == '读取') {
                let zhiling_str1 = main('读取开关', '位置0', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str1)
            }
            else {
                if (kaiguan_switch) {
                    kaiguan_switch = false
                    let zhiling_str1 = main('设置开关输出', '位置0', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str1)
                } else {
                    kaiguan_switch = true
                    let zhiling_str1 = main('设置开关输出', '位置0', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str1)
                }
            }
            break;
        case 'switch_2':
            if (gongneng2.value == '读取') {
                let zhiling_str2 = main('读取开关', '位置1', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str2)
            }
            else {
                if (kaiguan_switch) {
                    kaiguan_switch = false
                    let zhiling_str2 = main('设置开关输出', '位置1', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str2)
                } else {
                    kaiguan_switch = true
                    let zhiling_str2 = main('设置开关输出', '位置1', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str2)
                }
            }
            break;
        case 'switch_3':
            if (gongneng2.value == '读取') {
                let zhiling_str3 = main('读取开关', '位置2', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str3)
            }
            else {
                if (kaiguan_switch) {
                    kaiguan_switch = false
                    let zhiling_str3 = main('设置开关输出', '位置2', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str3)
                } else {
                    kaiguan_switch = true
                    let zhiling_str3 = main('设置开关输出', '位置2', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str3)
                }
            }
            break;
        case 'switch_4':
            if (gongneng2.value == '读取') {
                let zhiling_str4 = main('读取开关', '位置3', '数量1', '空', test_data, 0x00)
                sendcommand(zhiling_str4)
            }
            else {
                if (kaiguan_switch) {
                    kaiguan_switch = false
                    let zhiling_str4 = main('设置开关输出', '位置3', 'OPEN', '空', test_data, 0x00)
                    sendcommand(zhiling_str4)
                } else {
                    kaiguan_switch = true
                    let zhiling_str4 = main('设置开关输出', '位置3', 'CLOSE', '空', test_data, 0x00)
                    sendcommand(zhiling_str4)
                }
            }
            break;

    }
}
var switch_set_auto = ref('设置开关使能');
function switch_set_auto_f() {
    if (switch_set_auto.value == '设置开关使能') {
        switch_set_auto.value = '设置开关失能';
        let zhiling_str = main('设置自动上报', '使能', '开关模块', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
    else {
        switch_set_auto.value = '设置开关使能';
        let zhiling_str = main('设置自动上报', '失能', '开关模块', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
}
var switch_get_auto = ref('读取开关上报');
function switch_get_auto_f() {
    let zhiling_str = main('设置自动上报', '获取自动上报状态', '开关模块', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
var shuru_set_auto = ref('设置输入使能');
function shuru_set_auto_f() {
    if (shuru_set_auto.value == '设置输入使能') {
        shuru_set_auto.value = '设置输入失能';
        let zhiling_str = main('设置自动上报', '使能', '输入模块', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
    else {
        shuru_set_auto.value = '设置输入使能';
        let zhiling_str = main('设置自动上报', '失能', '输入模块', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
}
var shuru_get_auto = ref('读取输入上报');
function shuru_get_auto_f() {
    let zhiling_str = main('设置自动上报', '获取自动上报状态', '输入模块', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
function read_AD() {
    let zhiling_str = main('读取模拟量', '空', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
function read_PWM() {
    let zhiling_str = main('PWM_DUTY', '读取PWM角度百分比', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
function get_auto_AD() {
    let zhiling_str = main('模拟量自动更新', '获取自动更新状态', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
var auto_AD = ref('AD自动更新')
function set_auto_AD() {
    if (auto_AD.value == 'AD自动更新') {
        auto_AD.value = '停止AD自动更新';
        let zhiling_str = main('模拟量自动更新', '停止模拟量自动更新', '空', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
    else {
        auto_AD.value = 'AD自动更新';
        let zhiling_str = main('模拟量自动更新', '气动模拟量自动更新', '空', '空', test_data, 0x00)
        console.log(zhiling_str)
        sendcommand(zhiling_str)
    }
}
//固件版本
function read_Firmware_V() {
    let zhiling_str = main('查询设备配置信息', '固件版本', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
//硬件版本
function read_Hardware_V() {
    let zhiling_str = main('查询设备配置信息', '硬件版本', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
var dianliu = ref('null')
//读取电流
function read_I() {
    let zhiling_str = main('读取电流', '空', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
var zhenkong = ref('null')
//读取真空
function read_Vacuum() {
    let zhiling_str = main('读取真空', '空', '空', '空', test_data, 0x00)
    console.log(zhiling_str)
    sendcommand(zhiling_str)
}
//重连接
function reconnect() {
    window.location.reload();
    // let zhiling_str = main('握手', '空', '空', '空', test_data, 0x00)
    // console.log(zhiling_str)
    // sendcommand(zhiling_str)
}
//串口回环测试
function chunk_test() {
    const test_data = [0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f, 0x0f]
    let zhiling_str = main('握手', '空', '空', '空', test_data, 0x00)
    message.success(zhiling_str)
    sendcommand(zhiling_str)
}
function get_all_runtime() {
    db.serialize(() => {
        db.all("SELECT * FROM log;", (err, row) => {
            last = Date.parse(row[0].Logtime);
        })
    })
}
//时间格式化
function formatDuring(mss) {
    var hours = parseInt(mss / (1000 * 60 * 60));
    var minutes = parseInt((mss % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = (mss % (1000 * 60)) / 1000;
    return hours + ":" + minutes + ":" + seconds;
}
//io组属性
var io_list = reactive([
    {
        class: "IOtest_1", io1text: "I-1", io2text: "I-2", io3text: "I-3", io4text: "I-4", io5text: "I-5", io6text: "I-6", io7text: "I-7"
        , io1: "i1", io2: "i2", io3: "i3", io4: "i4", io5: "i5", io6: "i6", io7: "i7"
    },
    {
        class: "IOtest_2", io1text: "I-8", io2text: "I-9", io3text: "I-10", io4text: "I-11", io5text: "I-12", io6text: "I-13", io7text: "I-14"
        , io1: "i8", io2: "i9", io3: "i10", io4: "i11", io5: "i12", io6: "i13", io7: "i14"
    },
    {
        class: "IOtest_3", io1text: "O-1", io2text: "O-2", io3text: "O-3", io4text: "O-4", io5text: "O-5", io6text: "O-6", io7text: "O-7"
        , io1: "o1", io2: "o2", io3: "o3", io4: "o4", io5: "o5", io6: "o6", io7: "o7"
    },
    {
        class: "IOtest_4", io1text: "O-8", io2text: "O-9", io3text: "O-10", io4text: "O-11", io5text: "O-12", io6text: "O-13", io7text: "O-14"
        , io1: "o8", io2: "o9", io3: "o10", io4: "o11", io5: "o12", io6: "o13", io7: "o14"
    }
])
//开关组属性
const switch_list = reactive([
    { class: "switch_1", text: "数据1", test_switch: "switch_1", button_text: "开关1" },
    { class: "switch_2", text: "数据2", test_switch: "switch_2", button_text: "开关2" },
    { class: "switch_3", text: "数据3", test_switch: "switch_3", button_text: "开关3" },
    { class: "switch_4", text: "数据4", test_switch: "switch_4", button_text: "开关4" },
])
const showModal = () => {
    visible.value = true;
}
const modalText = ref('输入密码退出');
const value = ref('');
const visible = ref(false);
const confirmLoading = ref(false);
var logout = false;
function keyboard() {
    // exec("osk.exe");
}
//退出确认
const handleOk = () => {
    modalText.value = '正在退出，请稍后...';
    if (value.value == '123456') {
        data = '退出DEBUG';
        confirmLoading.value = true;
        visible.value = true;
        logout = true;
        // 退出调试
        setTimeout(() => {
            if (logout) {
                visible.value = false;
                confirmLoading.value = false;
            } else {
                console.log(data)
                confirmLoading.value = false;
            }
            router.push('/setting');
        }, 1000)
        
    } else {
        modalText.value = '密码错误，请重新输入';
        data = '密码错误，退出失败'
        logout = false
    }
}


var name_file = true
// 按钮命名
function button_rename() {
    if (name_file) {
        let nameMap = yaml.load(fs.readFileSync('resources/communications/name.yaml'), 'utf8')
        for (let i = 0; i < 4; i++) {
            io_list[i].io1text = nameMap[io_list[i].io1text]
            io_list[i].io2text = nameMap[io_list[i].io2text]
            io_list[i].io3text = nameMap[io_list[i].io3text]
            io_list[i].io4text = nameMap[io_list[i].io4text]
            io_list[i].io5text = nameMap[io_list[i].io5text]
            io_list[i].io6text = nameMap[io_list[i].io6text]
            io_list[i].io7text = nameMap[io_list[i].io7text]
        }
    }
}
const IV_read = setInterval(() => {
    now = Date.parse(datetime());
    get_all_runtime();
    all_runtime.value = formatDuring(now.value - last.value);
    read_I();
    setTimeout(() => {
        read_Vacuum();
    }, 500);
}, 1000)
const ComInterval = setInterval(() => {
    main_analysis(readCom())
}, 400)
onMounted(() => {
    button_rename()
})
onUnmounted(() => {
    // COM.close()
    // COM=null
    // clearInterval(xunhuanlogout)
    // xunhuanlogout=null
    clearInterval(IV_read)
    // IV_read=null
    clearInterval(ComInterval)
    // ComInterval=null
})
// onBeforeUnmount(()=>{
//     clearInterval(xunhuanlogout)
//     learInterval(IV_read)
//     clearInterval(ComInterval)
// })
</script>

<style>
.fun_4 {
    position: absolute;
    top: 670px;
    left: 150px;
}

.IOtest {
    margin: 5px;
}

.test_button {
    margin: 5px;
    width: 60px;
    font-size: 10px;
}

.chunk_button .connect_button {
    margin: 5px;
    width: auto;
    font-size: 10px;
}

.test_switch_span {
    font-size: 18px;
    color: #fff;
}

.test_switch_data {
    margin: 5px;
}

#leijiyunxing {
    position: absolute;
    top: -100px;
}

.begin {
    position: absolute;
    top: -100px;
}
</style>
