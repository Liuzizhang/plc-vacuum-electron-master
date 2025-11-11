<template>
<div class="main log-table main_left">
  <a-table :columns="columns" :data-source="data" :pagination="false" :scroll="{ y: 550 }" >
    <template #name="{ text }">
      <a>{{ text }}</a>
    </template>
    <template #customTitle>
      <span>
        Name
      </span>
    </template>
    <template #tags="{ text: tags }">
      <span>
        <a-tag
          v-for="tag in tags"
          :key="tag"
          :color="tag === 'error' ? 'warning' : tag.length > 5 ? 'geekblue' : 'green'">
          {{ tag.toUpperCase() }}
        </a-tag>
      </span>
    </template>
  </a-table>
</div>
<!-- <span class="selecttime" >按照时间筛选</span>
  <a-range-picker 
  v-model:value="select_time" 
  show-time 
  class="selecttime" 
  :placeholder="['开始时间', '结束时间']" 
  @change="onChangeRangeDate(select_time)" 
  format="YYYY-MM-DD HH:mm:ss"
  :locale="locale"/>
  <span  class="selecttype" >按照类型筛选</span>
  <a-select
      ref="select"
      v-model:value="select_type"
      style="width: 120px"
      @change="handleChange(select_type)"
      class="selecttype"
    >
      <a-select-option value="all">所有</a-select-option>
      <a-select-option value="info">info</a-select-option>
      <a-select-option value="warning">warning</a-select-option>
      <a-select-option value="error">error</a-select-option>
    </a-select> -->
<a-button class="button-group" @click="download(data)">
    导出日志
  </a-button>
  <a-button class="button-group2" @click="showModal">
  清空日志
  </a-button>
  <a-modal
      v-model:visible="visible"
      title="清空日志"
      ok-text="确认"
      cancel-text="取消"
      @ok="hideModal"
    >
      <p>确认清空日志吗？</p>
    </a-modal>
</template>
<script>
import locale from 'ant-design-vue/es/date-picker/locale/zh_CN';
//DownloadOutlinedent, SmileOutlined, DownOutlined, 
import {  reactive, ref,defineComponent } from 'vue';
import { message } from 'ant-design-vue';
import sq3 from "sqlite3";
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');


const columns = [
  {
    title: '日志编号',
    dataIndex: 'logid',
    key: 'logid',
  },
  {
    title: '日志类型',
    dataIndex: 'logtype',
    key: 'logtype',
  },
  {
    title: '日志时间',
    dataIndex: 'logtime',
    key: 'logtime',
  },
  {
    title: '日志内容',
    key: 'log',
    dataIndex: 'log',
  },
];
const data=reactive([]);
const sqlite3 = sq3.verbose()
const db = new sqlite3.Database('test.db')
function select_sql(){
        db.serialize(() => {
        db.all("select * from log;", (err, res) => {
          if(res.length>10000){delete_sql()}
                    if (err) throw err
                    for(let i=0;i<res.length;i++){
                      data.push({
                        key:i,
                        logid:res[i].Logid,
                        logtype:res[i].Logtype,
                        logtime:res[i].Logtime,
                        log:res[i].Log,
                      })
                    }
                })
          })
}
function select_dataV_sql(){
        db.serialize(() => {
        db.all("select * from workdataV;", (err, res) => {
          if(res.length>1000000){delete_dataV_sql()}
                })
          })
}
function select_dataI_sql(){
        db.serialize(() => {
        db.all("select * from workdataI;", (err, res) => {
          if(res.length>1000000){delete_dataI_sql()}
                })
          })
}
function delete_dataV_sql(){
  db.serialize(() => {
    db.run("delete from workdataV;", (err, res) => {
            if (err) throw err
            else
            {
              data.splice(0,data.length)
              return res}
              })
    db.run("UPDATE sqlite_sequence SET seq = 0 WHERE name='workdataV';", (err, res) => {
            if (err) throw err
            else
            {
              return res}
              })
  })
}
function delete_dataI_sql(){
  db.serialize(() => {
    db.run("delete from workdataI;", (err, res) => {
            if (err) throw err
            else
            {
              data.splice(0,data.length)
              return res}
              })
    db.run("UPDATE sqlite_sequence SET seq = 0 WHERE name='workdataI';", (err, res) => {
            if (err) throw err
            else
            {
              return res}
              })
  })
}
function delete_sql(){
  db.serialize(() => {
    db.run("delete from log;", (err, res) => {
            if (err) throw err
            else
            {
              data.splice(0,data.length)
              return res}
              })
    db.run("UPDATE sqlite_sequence SET seq = 0 WHERE name='log';", (err, res) => {
            if (err) throw err
            else
            {
              return res}
              })
  })
}
function download(data){
  var blob = new Blob([JSON.stringify(data)], {type: "application/json"});
  // var blob = new Blob([data], {type: "text/plain;charset=utf-8"});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = "log.txt";
  a.click();
}
export default defineComponent({
  setup() {
  const visible = ref(false);
  var select_time=ref(null)
  var select_type=ref(null)
  function  onChangeRangeDate(dateString){
    let start_time=dateString[0].format("YYYY-MM-DD HH:mm:ss")
    let end_time=dateString[1].format("YYYY-MM-DD HH:mm:ss")
    data.splice(0,data.length)
           db.serialize(() => {
            // ,end_time
            db.all("select * from log where Logtime > ? and Logtime < ? ;",start_time,end_time,(err, res) => {
                        if (err) 
                          {
                            message.error("查询失败:"+err)
                            throw err                      
                          }
                        for(let i=0;i<res.length;i++){
                          data.push({
                            key:i,
                            logid:res[i].Logid,
                            logtype:res[i].Logtype,
                            logtime:res[i].Logtime,
                            log:res[i].Log,
                          })
                        }

                    })
              })
    }
    function handleChange(value) {
      if(value=="all"){
        data.splice(0,data.length)
        select_sql()
      }
      else{
        data.splice(0,data.length)
        db.serialize(() => {
        db.all("select * from log where Logtype = ? ;",value,(err, res) => {
                    if (err) 
                      {
                        message.error("查询失败:"+err)
                        throw err                      
                      }
                    for(let i=0;i<res.length;i++){
                      data.push({
                        key:i,
                        logid:res[i].Logid,
                        logtype:res[i].Logtype,
                        logtime:res[i].Logtime,
                        log:res[i].Log,
                      })
                    }

                })
          })
      }
    }
    const showModal = () => {
      visible.value = true;
    };

    const hideModal = () => {
      delete_sql()
      message.success("清空日志成功")
      visible.value = false;  
    };
    return {
      select_time,
      select_type,
      onChangeRangeDate,
      handleChange,
      data,
      locale,
      columns,
      delete_sql,
      select_sql,
      download,
      showModal,
      hideModal,
      visible,
    };
  },

  components: {
    // SmileOutlined,
    // DownOutlined,
    //  DownloadOutlined,
  },
  mounted() {
    select_sql()
    select_dataV_sql()
    select_dataI_sql()
    data.splice(0,data.length)
  }
  });
</script>
<style>
.log-table {
  /* height:100%; */
  background-color: #fff;
  /* border: rebeccapurple 1px solid; */
}
.selecttime{
  position: absolute;
  top: -200px;
  left: 150px;
}
.selecttype{
  position: absolute;
  top: -200px;
  left: 170px;
}
.button-group {
  position: absolute;
  /* position: relative; */
  left: 160px;
  top: -110px;
  margin-top: -20px;
}
.button-group2 {
  position: absolute;
  /* position: relative; */
  left: 260px;
  top: -110px;
  /* top: 600px; */
  margin-top: -20px;
}
.log-table .p{
  font-size: 18px;
}
.log-table div{
  font-size: 18px;
}
a-select-option{
  font-size: 18px;
}
</style>