const map_table = [
    [0x1B, 0x15],
    [0x1A, 0x14],
    [0x19, 0x13],
    [0x17, 0x12],
    [0x16, 0x11],
    [0x15, 0x10],
    [0x13, 0x0F],
    [0x12, 0x0E],
    [0x11, 0x0D],
    [0x0F, 0x0C],
    [0x0E, 0x0B],
    [0x0D, 0x0A],
    [0x0B, 0x09],
    [0x0A, 0x08],
    [0x09, 0x07],
    [0x07, 0x06],
    [0x06, 0x05],
    [0x05, 0x04]
]
const PCMD_START = 0x5A
const PCMD_END = 0xA5
function encryption(data){
    bsp_encrypt_res_code_init();
    let map_zero = [4, 8, 12, 16, 20, 24]
    if (typeof(data) == "undefined")
        return Encryption_Res.ER_Input_NULL
    if (data[0] != [PCMD_START] || data[31] != PCMD_END)
        return Encryption_Res.ER_Input_Format_Err
    if (data[28] > 0x0E)
        return Encryption_Res.ER_Data_Overflow
    //  Move data
    for (let i = 0; i < 18; i++)
        data[map_table[i][0]] = data[map_table[i][1]]
    for (let i = 0; i < 6; i++)
        data[map_zero[i]] = 0x00
        // Get Key
     var key = bsp_random(0x1234, 0xFFFF)
    data[1] = key >>> 8
    data[2] = key & 0xFF

    // Load device type
    let temp_cal = (data[1] >>> 2) + (data[2] << 2)
    data[3] = ((temp_cal | 0x10) & 0x7F) + data[3]

    // Load payload length
    temp_cal = (data[1] << 2) + (data[2] >>> 2)
    data[28] = ((temp_cal | 0x10) & 0x7F) + data[28]

    // encrypt
    let factor = bsp_enc_get_factor(data)
    let values = bsp_enc_get_values(data)

    for (let i = 0; i < 6; i++)
        values[i] *= factor[i]

    bsp_enc_load_result(data, values)

    // Swap bytes
    temp_cal = data[3] >>> 4
    for (let i = 3; i < 28; i++)
        data[i] = (data[i] << 4 | data[i + 1] >>> 4) & 0xFF
    data[28] = ((data[28] << 4) | temp_cal) & 0xFF

    // Get CRC
    let crc = bsp_crc16(data, 29)
    data[29] = crc >> 8
    data[30] = crc & 0xFF

    // Swap bytes 2
    for (let i = 2; i < 32; i += 2)
        data[i] = ((data[i] >>> 4) | (data[i] << 4)) & 0xFF
    return data    
}
function decryption(_buf){
    bsp_encrypt_res_code_init();
    // console.log(_buf)
    let decode=[]
    for (let i = 0; i < 18; i++)
        decode[i] = 0x00;                                                                
    if (_buf.length == 0)                                     
        return 'ER_Out_Buf_NULL';                                  
    if (_buf[0] != PCMD_START||_buf[31] != PCMD_END)                              
        return 'ER_Input_Format_Err';
    // Decode struct initlize 
    //var device_type=0x00
    //var payload_length=0

    // Reswap bytes 2
    for (let i = 2; i < 32; i += 2)
        _buf[i] = ((_buf[i] >>> 4) | (_buf[i] << 4)) & 0xFF
    
    //Check and clear CRC
    if (bsp_crc16(_buf, 29) != (_buf[29] << 8 | _buf[30]))
        return Encryption_Res.ER_CRC_Err

    _buf[29] = 0x00
    _buf[30] = 0x00
    //Reswap data
    let temp_cal = _buf[28] & 0x0F
    for (let i = 28; i > 3; i--)
        _buf[i] = (_buf[i] >>>4  | _buf[i-1] << 4) & 0xFF
    _buf[3]=(_buf[3]>>>4|temp_cal<<4)&0xFF

    //Decode data
    let factor = bsp_dec_get_factor(_buf)
    let values = bsp_dec_get_values(_buf)
    for (let i = 0; i < 6; i++)
        values[i] /= factor[i]
    bsp_dec_load_result(_buf, values)

    //Decode device type
    temp_cal=(_buf[1]>>>2)+(_buf[2]<<2)
    _buf[3]=_buf[3]-((temp_cal|0x10)&0x7F)
    temp_cal=(_buf[1]<<2)+(_buf[2]>>>2)
    _buf[28]=_buf[28]-((temp_cal | 0x10) &0x7F)

    //Move data
    for (let i = 17; i >=0; i--)
        _buf[map_table[i][1]] = _buf[map_table[i][0]]
    for(let i=22;i<28;i++){
        _buf[i]=0x00
    }
        return _buf 
}
function bsp_crc16(data, length) {
    var crc = 0xFFFF;
    for (let i = 0; i < length; i++) {
        crc = (crc ^ (data[i]))
        for (let j = 0; j < 8; j++) {
            crc = (crc & 1) != 0 ? ((crc >>> 1) ^ 0xA001) : (crc >>> 1)
        }
    }
    return crc
}
function bsp_random(_min, _max) {
    if (_min >= _max)
        return _min;
    return Math.floor(Math.random() * (_max - _min + 1) + _min)
}

var Encryption_Res = {}

function bsp_encrypt_res_code_init() {
    if (typeof(Encryption_Res) == "undefined") {
        let i = 0     
        Encryption_Res.ER_Normal = i++;
        Encryption_Res.ER_Input_NULL = i++;
        Encryption_Res.ER_Device_Type_Overflow = i++;
        Encryption_Res.ER_Data_Overflow = i++;
        Encryption_Res.ER_Payloaddata_NULL = i++;
        Encryption_Res.ER_Outdata_NULL = i++;
        Encryption_Res.ER_Inputdata_NULL = i++;
        Encryption_Res.ER_Input_Format_Err = i++;
        Encryption_Res.ER_Input_Check_Err = i++;
        Encryption_Res.ER_Encryption_Sucess = i++;
        Encryption_Res.ER_Decode_Sucess = i++;
    }
}
function bsp_enc_load_result(data, _values) {
    for (let i = 0; i < 6; i++) {
        let byte_0 = (_values[i] >> 24) & 0xFF
        let byte_1 = (_values[i] >> 16) & 0xFF
        let byte_2 = (_values[i] >> 8) & 0xFF
        let byte_3 = _values[i] & 0xFF
        data[4 * (i + 1)] = byte_0
        data[4 * (i + 1) + 1] = byte_1
        data[4 * (i + 1) + 2] = byte_2
        data[4 * (i + 1) + 3] = byte_3
    }
}

function bsp_enc_get_values(data) {
    let value_0 = (data[4] << 24) + (data[5] << 16) + (data[6] << 8) + data[7]
    let value_1 = (data[8] << 24) + (data[9] << 16) + (data[10] << 8) + data[11]
    let value_2 = (data[12] << 24) + (data[13] << 16) + (data[14] << 8) + data[15]
    let value_3 = (data[16] << 24) + (data[17] << 16) + (data[18] << 8) + data[19]
    let value_4 = (data[20] << 24) + (data[21] << 16) + (data[22] << 8) + data[23]
    let value_5 = (data[24] << 24) + (data[25] << 16) + (data[26] << 8) + data[27]
    return [value_0, value_1, value_2, value_3, value_4, value_5]
}

function bsp_enc_get_factor(data) {
    let factor_0 = data[1] | 0x02
    let factor_1 = (data[1] & 0xF0) | data[2] >>> 4 | 0x04;
    let factor_2 = (data[1] & 0xF0) | (data[2] & 0x0F) | 0x08;
    let factor_3 = data[1] << 4 | data[2] >>> 4 | 0x10;
    let factor_4 = data[1] << 4 | (data[2] & 0x0F) | 0x20;
    let factor_5 = data[2] | 0x40;
    return [factor_0 & 0xFF, factor_1 & 0xFF, factor_2 & 0xFF, factor_3 & 0xFF, factor_4 & 0xFF, factor_5 & 0xFF]
}
function bsp_dec_load_result(data, _values) {
    for (let i = 0; i < 6; i++) {
        let byte_0 = (_values[i] >> 24) & 0xFF
        let byte_1 = (_values[i] >> 16) & 0xFF
        let byte_2 = (_values[i] >> 8) & 0xFF
        let byte_3 = _values[i] & 0xFF
        data[4 * (i + 1)] = byte_0
        data[4 * (i + 1) + 1] = byte_1
        data[4 * (i + 1) + 2] = byte_2
        data[4 * (i + 1) + 3] = byte_3
    }
}
function bsp_dec_get_values(data) {
    let value_0 = (data[4] << 24) + (data[5] << 16) + (data[6] << 8) + data[7]
    let value_1 = (data[8] << 24) + (data[9] << 16) + (data[10] << 8) + data[11]
    let value_2 = (data[12] << 24) + (data[13] << 16) + (data[14] << 8) + data[15]
    let value_3 = (data[16] << 24) + (data[17] << 16) + (data[18] << 8) + data[19]
    let value_4 = (data[20] << 24) + (data[21] << 16) + (data[22] << 8) + data[23]
    let value_5 = (data[24] << 24) + (data[25] << 16) + (data[26] << 8) + data[27]
    return [value_0, value_1, value_2, value_3, value_4, value_5]
}

function bsp_dec_get_factor(data) {
    let factor_0 = data[1] | 0x02
    let factor_1 = (data[1] & 0xF0) | data[2] >>> 4 | 0x04;
    let factor_2 = (data[1] & 0xF0) | (data[2] & 0x0F) | 0x08;
    let factor_3 = data[1] << 4 | data[2] >>> 4 | 0x10;
    let factor_4 = data[1] << 4 | (data[2] & 0x0F) | 0x20;
    let factor_5 = data[2] | 0x40;
    return [factor_0 & 0xFF, factor_1 & 0xFF, factor_2 & 0xFF, factor_3 & 0xFF, factor_4 & 0xFF, factor_5 & 0xFF]
}
function num_to_hex(buf) {
    let str = ""
    for (let i = 0; i < 32; i++)
        str = str + ("00" + buf[i].toString(16).toUpperCase()).slice(-2) + " "
    console.log(str)
}
export {encryption,decryption,num_to_hex}