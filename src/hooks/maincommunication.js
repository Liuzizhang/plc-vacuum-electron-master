

const yaml = require('js-yaml');
const fs = require('fs-extra');
let reqMap;
let result=[];
let peload=[];
function main(cmd,parm0,parm1,parm2,data,user_define_len)
{
    // var user_define_len=0x00;
    reqMap = yaml.load(fs.readFileSync('resources/communications/req_communication.yaml'),'utf8');
    result[0]=0x5A
    ran_content(result,0x1234,0xFFFF)
    result[3]=0x66
    send_data(cmd,parm0,parm1,parm2,data)    
    for(let i=0;i<peload.length;i++){
        result[i+4]=peload[i]
    }
    result[28]=user_define_len  
    crc_check(result,29)
    result[31]=0xA5
    for(let i=0;i<result.length;i++){
        // console.log('sesult '+i+'='+result[i])
    }
    let buffer_result= numberarrytouint8arry(result)
    for(let i=0;i<buffer_result.length;i++){
        // console.log('buffer_result '+i+'='+buffer_result[i])
    }
    return buffer_result;
}
// function main_r(verification,decode_data){
//     // let data=[];
//     resMap = yaml.load(fs.readFileSync('resources/communications/res_communication.yaml'),'utf8');
//     // message.success(verification[0]|0x80)
//     if((verification[0]|0x80)==decode_data[0]){
//         // message.success('接收成功')
//         if(decode_data[0]==0x9E){
//             let ReadResult=[]
//             ReadResult.push(resMap[decode_data[2]])
//             return ReadResult
//         }else{
//             if(verification[1]==decode_data[1]){  
//                 console.log('verification[1]==decode_data[1]')        
//                 if(verification[2]==decode_data[2]){
//                     console.log('verification[2]==decode_data[2]')
//                     let ResultCode=resMap[decode_data[3]]
//                     message.success(ResultCode)
//                     let UserData=[]
//                     if(decode_data[24]!=0x00){
//                         for(let i=4;i<decode_data[decode_data.length-1];i++)
//                             {
//                                 UserData[i-4]=decode_data[i]
//                             }   
//                             for(let i=0;i<UserData.length;i++){
//                                 console.log('UserData '+i+'='+UserData[i])
//                                 message.success(UserData)
//                             }                                        
//                     }                     
//                         // return UserData
//                 }else
//                 {message.error('参数2错误')
//                 message.error('发送：'+verification[2])
//                 message.error('响应：'+decode_data[2])
//                     // return 
//                 }
//             }else
//                 {message.error('参数1错误')
//                 message.error('发送：'+verification[1])
//                 message.error('响应：'+decode_data[1])
//                 // return 
//             }
//         }
//     }else
//        { message.error('命令响应错误')
//         message.error('发送：'+verification[0])
//         message.error('响应：'+decode_data[0])
//         // return 
//     }
//     console.log('temp_data'+decode_data)
//     return decode_data
// }
function ran_content(arry,min,max)
{
    if (min >= max)
        return min;
    var key= Math.floor(Math.random() * (max - min + 1) + min)
    arry[1] = key >>> 8
    arry[2] = key & 0xFF
    return arry
} 
function send_data(cmd,parm0,parm1,parm2,data,user_define_len){
    peload[0]=reqMap[cmd][2]
    peload[1]=reqMap[parm0][2]
    peload[2]=reqMap[parm1][2]
    peload[3]=reqMap[parm2][2]     
    for(let i=4;i<data.length+4;i++){
        peload[i]=data[i-4]
    }     
    for(let i=peload.length;i<user_define_len;i++){
        peload[i]=0x00   
    }
    // 无效 填充位
    for(let i=0;i<6;i++){
        peload[i+18]=0x00
    }

    return peload;
}
function crc_check(data,length){
    var crc = 0xFFFF;
    for (var i = 0; i < length; i++) {
        crc = (crc ^ (data[i]))
        for (var j = 0; j < 8; j++) {
            crc = (crc & 1) != 0 ? ((crc >>> 1) ^ 0xA001) : (crc >>> 1)
        }
    }
    return crc
}
function numberarrytouint8arry(numberarry){
    let uint8arry=[];
    for(let i=0;i<numberarry.length;i++){
        uint8arry[i]=numberarry[i]&0xFF
    }
    return uint8arry;
}
export {main}