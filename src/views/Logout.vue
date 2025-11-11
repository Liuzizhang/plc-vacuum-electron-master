<template>
  <div class="main main_left">
    <a-modal
      title="退出"
      v-model:visible="visible"
      :confirm-loading="confirmLoading"
      @ok="handleOk"
    >
      <p>{{ modalText }}</p>
      <a-input-password v-model:value="value" placeholder="请输入密码" v-on:focus="keyboard()"/>
    </a-modal>
  </div>
</template>

<script >
import { datetime } from "../hooks";
import sq3 from "sqlite3";
import { ref, defineComponent } from 'vue';
const {ipcRenderer} = require('electron');
// const exec = require("child_process").exec;
var data=ref();
const sqlite3 = sq3.verbose()
const db = new sqlite3.Database('test.db')
function insert_log(data){
  db.serialize(() => {
  db.run("insert into log values(null,'info',?,?);",datetime(),data,() => {
        console.log('insert log success')
    })
  })
}
// helloword

export default defineComponent({
  setup() {
    const modalText = ref('输入密码退出');
    const value = ref('');
    const visible = ref(false);
    const confirmLoading = ref(false);
    var logout=false;
    visible.value = true;
    function keyboard(){
      // exec("osk.exe");
    }
    const handleOk = () => {
      modalText.value = '正在退出，请稍后...';
        if(value.value=='123456'){
        data='退出成功';
        insert_log(data);
        confirmLoading.value = true;
        logout=true
      }else{
        modalText.value = '密码错误，请重新输入';
        data='密码错误，退出失败'
        insert_log(data)
        logout=false}
      setTimeout(() => {
      if(logout){
        console.log(data)
        ipcRenderer.send('close-me')
        ipcRenderer.send("window-all-closed");
        visible.value = false;
        confirmLoading.value = false;
      }else{
        console.log(data)
        confirmLoading.value = false;
      }
      }, 1000);
    };
    return {
      modalText,
      value,
      visible,
      confirmLoading,
      handleOk,
      logout,
      keyboard
    };
  },
});
</script>
<style lang="scss">

</style>